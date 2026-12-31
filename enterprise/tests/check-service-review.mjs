// Local-only review of the approved service pages and inquiry flow.
import assert from "node:assert/strict";
import { chromium } from "playwright-core";
import { mkdir, writeFile } from "node:fs/promises";
import { once } from "node:events";
import { previewServer } from "../scripts/preview.mjs";

const folder = "output/service-review";
const formsOnly = process.argv.includes("--forms-only");
const slugs = ["ax", "infra", "security", "education", "advisory"];
const allRoutes = ["", ...slugs, "about", "method", "contact"];
const viewports = [[1440, 900], [390, 844], [320, 568], [844, 390]];
const expectations = {
  ko: {
    hints: [
      "AI에게 어떤 일을 맡기고 싶으신가요?",
      "현재 사용 중인 장비와 고민하고 계신 환경을 알려주세요.",
      "어떤 정보를 보호하고 싶으신지 편하게 들려주세요.",
      "함께 배울 분들과 교육을 통해 기대하는 변화를 알려주세요.",
      "지금 어떤 중요한 결정을 앞두고 계신가요?",
      "어디서부터 시작해야 할지 모르셔도 괜찮습니다. 편하게 이야기해 주세요.",
    ],
    labels: ["검증과 인수인계", "성능 검증과 운영 인계", "보안 진단과 재검증", "교육 효과 검증", "자문 결과물"],
    errors: ["성함을 입력해 주세요.", "이메일 주소를 다시 확인해 주세요.", "문의하실 내용을 입력해 주세요.", "온라인 문의를 위해 개인정보 수집 및 이용에 동의해 주세요."],
    copy: "내용 복사",
    copied: "문의 내용을 복사했습니다.",
    manual: "아래 내용을 선택해 복사하세요.",
    sending: "문의를 보내고 있습니다.",
    unconfirmed: "문의 접수를 확인하지 못했습니다.",
    accepted: "좋은 인연은 작은 대화에서 시작됩니다.",
    home: "처음으로 돌아가기",
    email: "이메일로 작성하기",
  },
  en: {
    hints: [
      "What would you like AI to do for you?",
      "Tell us about your current equipment and the environment you’re concerned about.",
      "Tell us what information you’d like to protect.",
      "Tell us who will be learning together and what you hope the training will change.",
      "What important decision are you facing right now?",
      "It’s fine if you don’t know where to start. Feel free to share what’s on your mind.",
    ],
    labels: ["Evaluation and handover", "Performance testing and handover", "Security assessment and retesting", "Measuring training outcomes", "What you receive"],
    errors: ["Please enter your name.", "Please check your email address.", "Please enter your inquiry.", "To submit an online inquiry, please agree to the collection and use of personal information."],
    copy: "Copy text",
    copied: "Your inquiry has been copied.",
    manual: "Select and copy the text below.",
    sending: "Sending your inquiry…",
    unconfirmed: "We couldn’t confirm receipt of your inquiry.",
    accepted: "Good relationships begin with a small conversation.",
    home: "Return to home",
    email: "Compose email",
  },
};

const report = { routes: [], links: [], forms: [], errors: [] };
await mkdir(folder, { recursive: true });
const server = previewServer();
server.listen(0, "127.0.0.1");
await once(server, "listening");
const base = "http://127.0.0.1:" + server.address().port;
const browser = await chromium.launch(process.env.JJGO_CHROME
  ? { executablePath: process.env.JJGO_CHROME, headless: true }
  : { channel: "chrome", headless: true });

const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const letterUI = ".jj-nudge, .detail-letter-slot, #jj-letter";
const pathFor = (lang, slug = "") => (lang === "en" ? "/en" : "") + "/" + (slug ? slug + "/" : "");
const field = (page, key) => page.locator('.inquiry [name="' + key + '"]');

async function ready(page, topic) {
  await page.waitForFunction((value) => {
    const select = document.querySelector(".inquiry select[name=topic]");
    return select && !select.matches(":disabled") && select.value === value;
  }, topic);
  assert.equal(await page.locator(letterUI).count(), 0);
}

async function capture(page, name) {
  await page.screenshot({ path: folder + "/" + name + ".png", animations: "disabled" });
}

async function go(page, path) {
  const response = await page.goto(base + path);
  assert.equal(response.status(), 200);
  await page.evaluate(() => document.fonts.ready);
}

async function verifyTopic(page, lang, topic) {
  await ready(page, topic);
  const index = [...slugs, "other"].indexOf(topic);
  assert.equal(await page.locator("#inquiry-topic-hint").innerText(), expectations[lang].hints[index]);
  assert.equal(await field(page, "message").getAttribute("maxlength"), "800");
}

async function verifyRoutes(page, lang, width, height) {
  const prefix = lang + "-" + width + "x" + height;
  for (const slug of allRoutes) {
    await go(page, pathFor(lang, slug));
    if (!slug) await page.waitForSelector(".passage[data-motion]");
    else await page.waitForTimeout(800);
    const issues = await page.evaluate(() => {
      const problems = [];
      if (document.documentElement.scrollWidth > innerWidth) problems.push("horizontal overflow");
      for (const el of document.querySelectorAll("main h1, main h2, main h3, main p, main li, main a, main input, main select, main textarea, main button")) {
        const r = el.getBoundingClientRect();
        if (!r.width || !r.height || getComputedStyle(el).visibility === "hidden") continue;
        if (r.right > innerWidth + 2 || r.left < -2) problems.push(el.innerText?.slice(0, 70) || el.className);
        if (el.scrollWidth > el.clientWidth + 3 && !["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName)) problems.push("text overflow: " + el.innerText?.slice(0, 60));
      }
      return problems.slice(0, 12);
    });
    assert.deepEqual(issues, [], prefix + " " + slug);
    assert.equal(await page.locator(letterUI).count(), 0);
    await capture(page, prefix + "-" + (slug || "home") + "-top");
    const menu = page.locator(".home-menu");
    if (await menu.isVisible()) {
      await menu.tap();
      const links = await page.locator(".nav a").evaluateAll((items) => items.map((item) => {
        const r = item.getBoundingClientRect();
        return r.bottom <= innerHeight + 1 && item.contains(document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2));
      }));
      assert(links.every(Boolean), "menu links fit " + prefix);
      if (slug === "contact") await capture(page, prefix + "-menu");
      await menu.tap();
    }
    if (slugs.includes(slug)) {
      const i = slugs.indexOf(slug);
      assert.equal(await page.locator("#approach .work-areas h3").count(), 3);
      assert.equal(await page.locator("#inquiry .technical-areas h3").count(), 3);
      assert.equal(await page.locator("#verification .product-scope h3").count(), 3);
      assert.equal(await page.locator("#verification .home-kicker").innerText(), expectations[lang].labels[i]);
      const actions = await page.locator(".product-page .detail-actions > a").evaluateAll((items) =>
        items.map((item) => {
          const r = item.getBoundingClientRect();
          return { top: r.top, right: r.right, left: r.left, height: r.height, width: r.width };
        }),
      );
      assert(actions.every((item) => item.height >= 44 && item.width >= 44 && item.right <= width + 1));
      assert(actions[0].right <= actions[1].left + 1 || actions[0].top + actions[0].height <= actions[1].top + 1);
      await page.locator(".scope-link").click();
      await page.waitForFunction(() => {
        const section = document.querySelector(".product-technical").getBoundingClientRect();
        const header = document.querySelector(".topbar").getBoundingClientRect();
        return location.hash === "#inquiry" && Math.abs(section.top - header.bottom) < 3;
      });
      for (const [id, selector] of [["examples", "#approach"], ["technical", "#inquiry"], ["verification", "#verification"], ["cta", ".product-cta"], ["example-note", ".product-example-note"], ["verification-note", ".product-verification-note"]]) {
        if (!await page.locator(selector).count()) continue;
        await page.locator(selector).evaluate((el) => el.scrollIntoView({ block: "start", behavior: "instant" }));
        await page.waitForTimeout(160);
        await capture(page, prefix + "-" + slug + "-" + id);
      }
      for (const selector of [".detail-actions .home-contact-link", ".product-cta a"]) {
        await go(page, pathFor(lang, slug));
        await page.locator(selector).click();
        await page.waitForURL(base + pathFor(lang, "contact") + "?topic=" + slug + "#inquiry");
        await verifyTopic(page, lang, slug);
        report.links.push({ lang, width, slug, placement: selector.includes("detail-actions") ? "top" : "bottom" });
      }
    }
    report.routes.push({ lang, width, height, route: pathFor(lang, slug) });
  }
}

async function validateForm(page, lang, width, state) {
  const t = expectations[lang];
  const name = lang + "-" + width;
  await go(page, pathFor(lang, "contact") + "?topic=ax#inquiry");
  for (const topic of [...slugs, "other"]) {
    await field(page, "topic").selectOption(topic);
    await verifyTopic(page, lang, topic);
  }
  await field(page, "topic").selectOption("security");
  const other = lang === "ko" ? "en" : "ko";
  await page.locator('.language-toggle a[lang="' + other + '"]').click();
  await page.waitForURL(base + pathFor(other, "contact") + "?topic=security#inquiry");
  await verifyTopic(page, other, "security");
  await page.locator('.language-toggle a[lang="' + lang + '"]').click();
  await page.waitForURL(base + pathFor(lang, "contact") + "?topic=security#inquiry");
  await verifyTopic(page, lang, "security");

  const submit = page.locator(".inquiry button[type=submit]");
  await submit.click();
  for (const [i, key] of ["name", "email", "message", "consent"].entries()) {
    assert.equal(await field(page, key).evaluate((el) => el.validationMessage), t.errors[i]);
    assert.equal(await page.locator("#" + key + "-error").innerText(), t.errors[i]);
  }
  await page.waitForFunction(() => {
    const label = document.querySelector('input[name="name"]').closest("label").getBoundingClientRect();
    const header = document.querySelector(".topbar").getBoundingClientRect();
    return label.top >= header.bottom - 1 && label.bottom <= innerHeight + 1;
  });
  assert.equal(state.posts.length, 0);
  await capture(page, name + "-validation");

  await field(page, "name").fill("   ");
  await field(page, "email").fill("invalid");
  await field(page, "message").fill("   ");
  await field(page, "consent").check();
  await submit.click();
  assert.equal(await field(page, "email").evaluate((el) => el.validationMessage), t.errors[1]);
  await field(page, "email").fill("qa@example.invalid");
  await submit.click();
  assert.equal(await page.locator("#name-error").innerText(), t.errors[0]);
  await field(page, "name").fill("Local QA");
  await submit.click();
  assert.equal(await page.locator("#message-error").innerText(), t.errors[2]);
  await field(page, "message").fill("Local synthetic inquiry. No real customer data.");
  await field(page, "company").fill("Test organization");
  await field(page, "consent").uncheck();
  await submit.click();
  assert.equal(await page.locator("#consent-error").innerText(), t.errors[3]);
  assert.equal(state.posts.length, 0);
  await field(page, "consent").check();

  await page.evaluate(() => { window.__denyCopy = true; });
  await page.getByRole("button", { name: t.copy }).click();
  const manual = page.locator(".inquiry textarea[readonly]");
  assert((await manual.inputValue()).includes("Local synthetic inquiry"));
  assert(await manual.isVisible());
  assert((await manual.locator("..").innerText()).includes(t.manual));
  await page.evaluate(() => { window.__denyCopy = false; });
  await page.getByRole("button", { name: t.copy }).click();
  await page.getByText(t.copied, { exact: true }).waitFor();
  assert((await page.evaluate(() => window.__copiedText)).includes("Local synthetic inquiry"));
  const email = new URL(await page.getByRole("link", { name: t.email }).getAttribute("href"));
  assert.equal(email.protocol, "mailto:");
  assert(email.searchParams.get("body").includes("Local synthetic inquiry"));
  await capture(page, name + "-copied");

  state.mode = "failure";
  await submit.click();
  await page.getByRole("button", { name: t.sending }).waitFor();
  assert(await submit.isDisabled());
  await page.evaluate(() => document.querySelector("form.inquiry").requestSubmit());
  await page.locator(".inquiry-error").waitFor();
  assert.equal(await page.locator(".inquiry-error h3").innerText(), t.unconfirmed);
  assert.equal(state.posts.length, 1);
  assert.equal(await field(page, "message").inputValue(), "Local synthetic inquiry. No real customer data.");
  assert.equal(await field(page, "name").inputValue(), "Local QA");
  assert.equal(await field(page, "company").inputValue(), "Test organization");
  assert.equal(await field(page, "email").inputValue(), "qa@example.invalid");
  assert(await field(page, "consent").isChecked());
  await capture(page, name + "-failure");

  state.mode = "accepted";
  await submit.click();
  await page.locator(".inquiry-success").waitFor();
  assert.equal(await page.locator(".inquiry-success h2").innerText(), t.accepted);
  await page.waitForFunction(() => {
    const receipt = document.querySelector(".inquiry-success");
    const heading = receipt?.querySelector("h2")?.getBoundingClientRect();
    const header = document.querySelector(".topbar").getBoundingClientRect();
    return document.activeElement === receipt && heading &&
      heading.top >= header.bottom - 1 && heading.bottom <= innerHeight + 1;
  });
  assert.equal(await page.locator("form.inquiry").count(), 0);
  assert.equal(state.posts.length, 2);
  assert.deepEqual(state.posts[1], state.posts[0], "retry keeps the id and payload");
  assert.deepEqual(Object.keys(state.posts[0]).sort(), ["id", "topic", "company", "name", "email", "message", "consent", "locale", "website"].sort());
  assert.equal(state.posts[0].topic, "security");
  assert.equal(state.posts[0].consent, true);
  assert.equal(state.posts[0].locale, lang);
  assert.equal(state.posts[0].website, "");
  assert(!await page.locator(".inquiry-success").innerText().then(text => text.includes("aqa12345")));
  await capture(page, name + "-accepted");
  await page.getByRole("link", { name: t.home }).click();
  await page.waitForURL(base + pathFor(lang));
  assert.equal(await page.locator(letterUI).count(), 0);
  report.forms.push({ lang, width, topics: 6, validation: "passed", clipboard: "mocked success and fallback", failureRetried: true, duplicateBlocked: true, accepted: true, receiptHeadingVisible: true, receiptFocused: true, home: true });
  state.posts.length = 0;
}

try {
  for (const [width, height] of viewports) {
    const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1, isMobile: width < 1000, hasTouch: width < 1000 });
    const state = { mode: "failure", posts: [] };
    await context.addInitScript(() => {
      sessionStorage.setItem("jjgo.visit.arrived", "1");
      sessionStorage.setItem("jjgo.visit.ready", "1");
      sessionStorage.setItem("jjgo.visit.opened", "1");
      sessionStorage.setItem("jjgo.visit.letter", JSON.stringify({ note: { letter: "Cached test letter" }, locale: "ko", openId: "synthetic" }));
      Object.defineProperty(navigator, "clipboard", { configurable: true, value: {
        writeText: async (text) => {
          if (window.__denyCopy) throw new Error("Clipboard unavailable");
          window.__copiedText = text;
        },
      } });
    });
    await context.route("**/*", async (route) => {
      const request = route.request();
      const url = request.url();
      if (url.startsWith(base + "/")) return route.continue();
      if (url === "https://letter.jjgo.io/api/inquiry") {
        const headers = { "access-control-allow-origin": base, "access-control-allow-methods": "POST, OPTIONS", "access-control-allow-headers": "content-type" };
        if (request.method() === "OPTIONS") return route.fulfill({ status: 204, headers });
        assert.equal(request.method(), "POST");
        state.posts.push(request.postDataJSON());
        await pause(350);
        return route.fulfill({ status: state.mode === "accepted" ? 201 : 503, headers, json: state.mode === "accepted" ? { state: "accepted", reference: "aqa12345" } : { state: "unavailable" } });
      }
      if (url.startsWith("https://letter.jjgo.io/api/")) report.errors.push("Unexpected visitor-letter request: " + url);
      return route.abort();
    });
    const page = await context.newPage();
    page.on("pageerror", (err) => report.errors.push(err.message));
    for (const lang of Object.keys(expectations)) {
      if (!formsOnly) await verifyRoutes(page, lang, width, height);
      assert.equal(state.posts.length, 0);
      await validateForm(page, lang, width, state);
      console.log("Verified", lang, width, height);
    }
    await context.close();
  }
  assert.deepEqual(report.errors, []);
  console.log("Verified", report.routes.length, "routes,", report.links.length, "inquiry links,", report.forms.length, "mocked inquiry flows.");
} finally {
  await writeFile(folder + (formsOnly ? "/verification-forms-final.json" : "/verification.json"), JSON.stringify(report, null, 2));
  await browser.close();
  server.closeAllConnections();
  server.close();
}
