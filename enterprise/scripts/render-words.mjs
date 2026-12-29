// Reuse the live home renderer offline. Detail pages receive only the
// finished lettering, with no viewer runtime or geometry downloads.
import { chromium } from "playwright-core";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import ts from "typescript";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
process.chdir(root);
const products = process.argv.includes("--products");
const target = products ? "public/product-type" : "public/lettering";
const compile = async (file) =>
  ts.transpileModule(await readFile(file, "utf8"), {
    compilerOptions: {
      target: ts.ScriptTarget.ES2022,
      module: ts.ModuleKind.ES2022,
    },
  }).outputText;
const modules = new Map();
for (const name of ["assembly", "home/glyphs", "deliverables"]) {
  modules.set("/" + name, await compile("app/" + name + ".ts"));
}
modules.set(
  "/site-spec",
  'import {modelWords} from "/deliverables"; export const sections=Object.keys(modelWords);',
);
const config = process.env.JJGO_CHROME
  ? { executablePath: process.env.JJGO_CHROME }
  : { channel: "chrome" };
const browser = await chromium.launch({ ...config, headless: true });
try {
  const page = await browser.newPage({ deviceScaleFactor: 2 });
  // Every request is supplied from this project. No preview server is required.
  await page.route("**/*", async (route) => {
    const path = new URL(route.request().url()).pathname;
    if (path === "/")
      return route.fulfill({
        contentType: "text/html",
        body: '<!doctype html><style>*{margin:0}canvas{display:block;width:100vw;height:94vh}</style><div class="detail-story"><div class="plate"><canvas></canvas></div></div>',
      });
    if (products && /^\/type\/[a-z]+\.bin$/.test(path))
      return route.fulfill({
        path: "source/product-type/" + path.split("/").pop(),
      });
    if (modules.has(path))
      return route.fulfill({
        contentType: "text/javascript",
        body: modules.get(path),
      });
    if (/^\/(?:type|objects)\/[a-z]+\.bin$/.test(path))
      return route.fulfill({ path: "public" + path });
    return route.abort();
  });
  await page.goto("http://localhost/");
  await mkdir(target, { recursive: true });
  const names = products
    ? ["ax", "infra", "security", "education", "advisory"]
    : await page.evaluate(async () =>
        Object.keys((await import("/deliverables")).modelWords),
      );
  for (const [width, height, suffix] of [
    [1440, 900, ""],
    [600, 900, "-small"],
  ]) {
    await page.setViewportSize({ width, height });
    for (const name of names) {
      const result = await page.evaluate(async (section) => {
        const { assemblyView, initialPose } = await import("/assembly");
        const { modelWords } = await import("/deliverables");
        const canvas = document.querySelector("canvas");
        const view = await assemblyView(canvas, new AbortController().signal, [
          section,
        ]);
        view.draw({
          ...initialPose(section),
          formation: 1,
          word: modelWords[section],
        });
        const webp = canvas.toDataURL("image/webp", 0.97);
        const error = canvas.getContext("webgl2").getError();
        view.dispose();
        if (error || !webp.startsWith("data:image/webp;"))
          throw Error("Rendering failed: " + section);
        return webp.split(",")[1];
      }, name);
      const data = Buffer.from(result, "base64");
      if (data.length < 1000) throw Error("Empty word: " + name);
      await writeFile(target + "/" + name + suffix + ".webp", data);
      console.log(name + suffix, data.length);
    }
  }
} finally {
  await browser.close();
}
