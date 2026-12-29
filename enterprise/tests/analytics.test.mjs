import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
import test from "node:test";
import vm from "node:vm";
import ts from "typescript";

const compile = (file) =>
  ts.transpileModule(
    readFileSync(new URL("../" + file, import.meta.url), "utf8"),
    {
      compilerOptions: {
        module: ts.ModuleKind.CommonJS,
        target: ts.ScriptTarget.ES2022,
      },
    },
  ).outputText;
const code = compile("instrumentation-client.ts");
async function simulate(path = "/", opts = {}) {
  const location = new URL(path, "https://jjgo.io");
  const events = [];
  let config, click;
  const posthog = {
    init: (_, options) => {
      config = options;
    },
    capture: (event, props) => events.push([event, props]),
  };
  class Element {
    constructor(url) {
      this.link = new URL(url, location);
    }
    closest() {
      return this.link;
    }
  }
  vm.runInNewContext(code, {
    exports: {},
    process: {
      env: { NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN: opts.token ?? "phc_unit_test" },
    },
    window: {},
    location,
    URLSearchParams,
    Element,
    navigator: { webdriver: opts.robot },
    localStorage: {
      getItem: () => {
        if (opts.unavailable) throw Error();
        return opts.disabled ? "1" : null;
      },
    },
    document: {
      addEventListener: (type, listener) => {
        if (type === "click") click = listener;
      },
    },
    require: (name) =>
      name === "posthog-js"
        ? { default: posthog }
        : { productIds: ["ax", "infra", "security", "education", "advisory"] },
  });
  await new Promise((resolve) => setImmediate(resolve));
  return {
    config,
    events,
    click: (href) => click?.({ target: new Element(href) }),
  };
}
test("analytics skips owners, previews, automated sessions and missing settings", async () => {
  for (const options of [
    { disabled: true },
    { robot: true },
    { unavailable: true },
    { token: "" },
  ])
    assert.equal((await simulate("/", options)).config, undefined);
  assert.equal((await simulate("http://127.0.0.1:4371/")).config, undefined);
});
test("only allowlisted service slugs reach the inquiry event", async () => {
  const s = await simulate("/en/education/");
  assert.ok(
    s.config.capture_pageview &&
      s.config.capture_pageleave &&
      s.config.disable_session_recording,
  );
  s.click("/en/education/");
  s.click("/en/contact/?topic=education&body=PRIVATE");
  s.click("/contact/?topic=PRIVATE");
  s.click("mailto:contact@jjgo.io?body=PRIVATE");
  assert.deepEqual(
    s.events.map(([event, p]) => [event, p.service]),
    [
      ["service_click", "education"],
      ["consulting_cta_click", "education"],
      ["consulting_cta_click", "general"],
    ],
  );
  assert.ok(!JSON.stringify(s.events).includes("PRIVATE"));
});
test("the contact form never autocaptures company, message or email drafts", async () => {
  for (const path of ["/contact/", "/en/contact/?topic=education"]) {
    const s = await simulate(path);
    assert.equal(s.config.autocapture, false);
    assert.ok(s.config.disable_session_recording);
    s.click("mailto:contact@jjgo.io?body=PRIVATE");
    assert.equal(s.events.length, 0);
  }
});
