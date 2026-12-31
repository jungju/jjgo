// This runs against the exact export that passed the content tests, never a live site.
import { chromium } from "playwright-core";
import { previewServer } from "../scripts/preview.mjs";
import { mkdir, writeFile } from "node:fs/promises";
import assert from "node:assert/strict";
import { once } from "node:events";

const folder = "output/feedback";
await mkdir(folder, { recursive: true });
const server = previewServer();
server.listen(0, "127.0.0.1");
await once(server, "listening");
const url = "http://127.0.0.1:" + server.address().port;
let browser;
const errors = [],
  report = [];
const sizeOf = (locator) =>
  locator.evaluate((el) => Number.parseFloat(getComputedStyle(el).fontSize));

async function settleDetailArrival(page) {
  await page.locator(".detail-opener").evaluate(async (opener) => {
    const layers = [
      ...opener.querySelectorAll(".product-photo, .article-hero-photo, .detail-word"),
    ];
    await Promise.all(
      layers
        .flatMap((layer) => layer.getAnimations())
        .map((animation) => animation.finished),
    );
  });
}

async function checkFramedPhoto(page, frame) {
  await frame.locator("img").evaluate((image) => image.decode());
  assert.equal(
    await frame.evaluate((el) => getComputedStyle(el).borderTopWidth),
    "1px",
  );
  if (!(await page.evaluate(() => CSS.supports("animation-timeline: view()")))) {
    return;
  }

  const entryTarget = await frame.evaluate((el) => {
    const rect = el.getBoundingClientRect();
    return rect.top + scrollY - (innerHeight - rect.height * 0.42);
  });
  // A photograph already in the first viewport uses the short arrival effect.
  // There is no earlier scroll position from which to test its view timeline.
  if (entryTarget > 0) {
    await page.evaluate(
      (top) => window.scrollTo({ top, behavior: "instant" }),
      entryTarget,
    );
    await page.waitForFunction(() => {
      const animation = document.querySelector(".work-photo-frame")
        .getAnimations()
        .find((motion) => motion.animationName === "work-photo-reveal");
      const progress = animation?.effect.getComputedTiming().progress;
      return progress > 0 && progress < 1;
    });
    assert.ok(
      await frame.evaluate((el) => getComputedStyle(el).transform !== "none"),
    );
  }

  await frame.evaluate((el) =>
    el.scrollIntoView({ behavior: "instant", block: "center" }),
  );
  await page.waitForFunction(() => {
    const animation = document.querySelector(".work-photo-frame")
      .getAnimations()
      .find((motion) => motion.animationName === "work-photo-reveal");
    return animation?.effect.getComputedTiming().progress === 1;
  });
  assert.equal(
    await frame.locator("img").evaluate(
      (el) => el.getAnimations()[0]?.effect.getComputedTiming().progress,
    ),
    1,
  );
}
// Inspect the composited pixels. WebGL drawing buffers can be discarded
// by the browser before a JS readback, even when the lettering is visible.
const tone = async (locator) => {
  const png = await locator.screenshot({ type: "png" });
  return locator.page().evaluate(
    async (src) => {
      const img = new Image();
      img.src = src;
      await img.decode();
      const canvas = document.createElement("canvas");
      const width = (canvas.width = img.naturalWidth),
        height = (canvas.height = img.naturalHeight);
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0);
      const data = ctx.getImageData(0, 0, width, height).data;
      let sum = 0;
      for (let i = 0; i < data.length; i += 4)
        sum += 0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2];
      return { mean: sum / (width * height) };
    },
    "data:image/png;base64," + png.toString("base64"),
  );
};
// Compare the same frame with and without the 3D layer. Ignore copy itself
// so a bright foreground heading cannot be mistaken for a highlight.
async function readBackdrop(page, selector) {
  const copy = page.locator(selector);
  const rect = await copy.boundingBox();
  // Hide navigation and content below the detail hero as well. Its animated
  // headings can enter a short viewport when the hero actions use fewer rows.
  const blank = await page.addStyleTag({
    content: selector + ",.topbar,.detail-opener ~ *{visibility:hidden!important}",
  });
  const on = await page.screenshot();
  const offSheet = await page.addStyleTag({
    content: ".plate canvas,.detail-word{visibility:hidden!important}",
  });
  const off = await page.screenshot();
  await offSheet.evaluate((e) => e.remove());
  await blank.evaluate((e) => e.remove());
  return page.evaluate(
    async ({ frames, rect }) => {
      const images = await Promise.all(
        frames.map(async (src) => {
          const image = new Image();
          image.src = src;
          await image.decode();
          const c = document.createElement("canvas");
          c.width = image.width;
          c.height = image.height;
          const ctx = c.getContext("2d");
          ctx.drawImage(image, 0, 0);
          return ctx.getImageData(0, 0, c.width, c.height).data;
        }),
      );
      const [a, b] = images;
      const luminance = (rgb, i) =>
        0.2126 * rgb[i] + 0.7152 * rgb[i + 1] + 0.0722 * rgb[i + 2];
      let lo = innerWidth,
        hi = 0,
        placed = 0,
        behind = 0,
        dark = 0,
        max = 0;
      for (let i = 0; i < a.length; i += 4) {
        const x = (i / 4) % innerWidth,
          y = Math.floor(i / 4 / innerWidth);
        const l = luminance(a, i),
          delta = Math.abs(l - luminance(b, i));
        if (delta < 4) continue;
        lo = Math.min(lo, x);
        hi = Math.max(hi, x);
        placed++;
        if (
          x >= rect.x &&
          x < rect.x + rect.width &&
          y >= rect.y &&
          y < rect.y + rect.height
        ) {
          behind++;
          if (l < 96) dark++;
          max = Math.max(max, l);
        }
      }
      return {
        span: (hi - lo + 1) / innerWidth,
        left: lo / innerWidth,
        right: (innerWidth - hi - 1) / innerWidth,
        behind,
        dark: dark / Math.max(1, behind),
        max,
        placed,
      };
    },
    {
      frames: [on, off].map(
        (png) => "data:image/png;base64," + png.toString("base64"),
      ),
      rect,
    },
  );
}
const check = async (lang, width, height) => {
  const prefix = lang === "ko" ? "/" : "/en/";
  const page = await browser.newPage({
    viewport: { width, height },
    reducedMotion: "no-preference",
  });
  const small = width < 721;
  const name = lang + "-" + width;
  const requests = [];
  const capture = (id) =>
    page.screenshot({ path: folder + "/" + name + "-" + id + ".png" });
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("response", (r) => {
    if (r.status() >= 400) errors.push(r.status() + " " + r.url());
  });
  page.on("request", (r) => requests.push(r.url()));
  await page.goto(url + prefix);
  await page.locator(".passage[data-motion]").waitFor({ timeout: 4500 });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForFunction(
    () => document.querySelector(".passage-visual img").naturalWidth > 0,
  );
  const brand = page.locator(".brand img.wordmark");
  assert.equal(await brand.getAttribute("src"), "/brand/JJGO.svg?v=20261229");
  const logo = await brand.boundingBox();
  assert.ok(
    logo.width >= (small ? 88 : 120) &&
      Math.abs(logo.width / logo.height - 522 / 142) < 0.02,
    name + " approved mark wrong proportions",
  );
  assert.ok(await brand.evaluate((img) => img.naturalWidth === 522));
  const palette = await page.evaluate(() => {
    const style = getComputedStyle(document.documentElement);
    return ["--brand-charcoal", "--brand-teal", "--brand-ivory"].map((n) =>
      style.getPropertyValue(n).trim().toLowerCase(),
    );
  });
  assert.deepEqual(palette, ["#191e20", "#4d9088", "#f3f2ec"]);
  assert.equal(
    await page
      .locator(".home-hero .contact-arrow")
      .evaluate((el) => getComputedStyle(el).backgroundColor),
    "rgb(77, 144, 136)",
  );
  const h1 = page.locator("h1");
  const title = await sizeOf(h1);
  const body = await sizeOf(page.locator(".home-hero-summary"));
  assert.ok(title >= (small ? 32 : 72), name + " headline " + title);
  assert.ok(body >= (small ? 16 : 25), name + " intro " + body);
  assert.ok(
    (
      await page.locator(".courtyard-still").evaluate((e) => e.currentSrc)
    ).includes("/atrium/courtyard"),
  );
  assert.equal(
    requests.some((s) => s.includes("/films/") || s.endsWith(".mp4")),
    false,
    name + " requested hidden film",
  );
  const top = await page.locator(".topbar").boundingBox(),
    hero = await h1.boundingBox();
  const cta = await page
    .locator(".home-hero-actions .home-contact-link")
    .boundingBox();
  const dock = await page.locator(".passage-foot").boundingBox();
  assert.ok(
    hero.y >= top.y + top.height - 1 &&
      cta.y + cta.height < dock.y + 1 &&
      dock.y + dock.height <= height + 2,
    name + " intro content must fit",
  );
  assert.ok(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  );
  await capture("entrance");
  if (!small && lang === "ko") {
    const distance = await page.locator(".entry-length").evaluate(
      (entry) => entry.offsetHeight - document.querySelector(".passage-stage").offsetHeight,
    );
    // Reach the caption on a cold visit before a single film frame is available.
    let resumeFilm;
    const gate = new Promise((resolve) => { resumeFilm = resolve; });
    const movie = "**/atrium/passage.mp4";
    const delayFilm = async (route) => {
      await gate;
      await route.continue();
    };
    await page.route(movie, delayFilm);
    try {
      await page.mouse.wheel(0, Math.round(distance * 0.77));
      await page.waitForFunction(() => {
        const root = document.querySelector(".passage");
        return Number(root.style.getPropertyValue("--answer")) > 0.95;
      });
      const layers = await page.evaluate(async () => {
        const lobby = document.querySelector(".lobby-still");
        await lobby.decode();
        const opacity = (selector) => getComputedStyle(document.querySelector(selector)).opacity;
        return [opacity(".courtyard-still"), opacity(".lobby-still"), opacity(".passage video")];
      });
      assert.deepEqual(layers, ["0", "1", "0"], "show only the lobby while the film is pending");
      await capture("lobby-before-video");
    } finally {
      resumeFilm();
    }
    await page.waitForFunction(() => getComputedStyle(document.querySelector(".passage video")).opacity === "1");
    await page.unroute(movie, delayFilm);
    await page.mouse.wheel(0, -Math.ceil(distance));
    await page.waitForSelector(".passage:not([data-underway]):not([data-film])");

    // Start with a decoded entrance frame, then cross into the lobby in one wheel gesture.
    await page.mouse.wheel(0, Math.round(distance * 0.1));
    await page.waitForFunction(() => {
      const video = document.querySelector(".passage-visual video");
      return video.currentTime > 0.5 && !video.seeking && video.readyState >= 2;
    });
    const monitor = await page.evaluateHandle(() => {
      const root = document.querySelector(".passage");
      const video = root.querySelector("video");
      const samples = [];
      const sample = () => {
        if (Number(root.style.getPropertyValue("--answer")) > 0.5)
          samples.push(root.hasAttribute("data-film"));
      };
      video.addEventListener("seeking", sample);
      return { samples, stop: () => video.removeEventListener("seeking", sample) };
    });
    await page.mouse.wheel(0, Math.round(distance * 0.69));
    await page.waitForFunction(() => {
      const video = document.querySelector(".passage-visual video");
      return !video.seeking && video.currentTime >= video.duration * 0.75;
    });
    const samples = await monitor.evaluate((monitor) => {
      monitor.stop();
      return monitor.samples;
    });
    assert.ok(samples.length && samples.every(Boolean), "a lobby seek exposed the entrance");
    await capture("lobby");
    await page.mouse.wheel(0, -Math.ceil(distance));
    await page.waitForSelector(".passage:not([data-underway]):not([data-film])");
  }
  await page
    .getByRole("link", {
      name: lang === "ko" ? "서비스 보기" : "View services",
      exact: true,
    })
    .click();
  await page.waitForFunction(
    () =>
      Math.abs(
        document.querySelector("#outcomes").getBoundingClientRect().top,
      ) < 2,
    null,
    { timeout: 4500 },
  );
  await page.waitForTimeout(450);
  const caption = await sizeOf(page.locator(".caption-title").first());
  assert.ok(
    caption >= (small ? 36 : 80),
    name + " first benefit must be prominent",
  );
  const benefits = page.locator("#outcomes");
  const backdrop = await tone(benefits);
  assert.ok(
    backdrop.mean < 80,
    name + " benefits flashed bright: " + backdrop.mean,
  );
  assert.equal(
    await benefits.locator("button, details, summary, [role=tab]").count(),
    0,
  );
  await capture("benefits");
  assert.deepEqual(await page.locator("#global-nav a").allTextContents(), [
    "AX",
    "INFRA",
    "SECURITY",
    "EDUCATION",
    "ADVISORY",
    "ABOUT",
    "CONTACT",
  ]);
  const links = benefits.getByRole("link");
  assert.equal(await links.count(), 5);
  for (const [i, slug] of [
    "ax",
    "infra",
    "security",
    "education",
    "advisory",
  ].entries()) {
    assert.equal(await links.nth(i).getAttribute("href"), prefix + slug + "/");
    assert.ok(await links.nth(i).isVisible());
    const expected = prefix + slug + "/";
    assert.equal(
      await page.locator("#global-nav a").nth(i).getAttribute("href"),
      expected,
    );
    assert.equal(
      await page
        .locator(".home-section")
        .nth(i)
        .locator(".chapter-links a")
        .getAttribute("href"),
      expected,
    );
    assert.equal(
      await links.nth(i).locator("span").textContent(),
      slug.toUpperCase(),
    );
  }
  await links.nth(4).focus();
  await page.keyboard.press("Enter");
  await page.waitForURL(url + prefix + "advisory/");
  await page.evaluate(() => document.fonts.ready);
  assert.match(
    await page.locator("h1").innerText(),
    lang === "ko"
      ? /비용과 성능의\s+최적점을 찾습니다/
      : /The right balance of\s+cost and performance/,
  );
  assert.match(
    await page.locator(".work-areas").innerText(),
    lang === "ko" ? /제안서와 견적/ : /proposal review/i,
  );
  assert.equal(await page.locator("details,summary,[role=tab]").count(), 0);
  await capture("advisory-detail");
  await page.goBack();
  await page.waitForSelector(".passage[data-motion]");
  await page.waitForFunction(
    () =>
      Math.abs(
        document.querySelector("#outcomes").getBoundingClientRect().top,
      ) < 2,
  );
  // A navigation round trip leaves the pointer over a different link. Measure the same neutral pose as the static detail word.
  await page.mouse.move(width / 2, height / 2);
  const assertWordPosition = async (shot, id) => {
    const selector =
      id === "detail" ? ".detail-copy" : "#" + id + " .chapter-copy";
    const copy = await page.locator(selector).boundingBox();
    const onRight = copy.x > width * 0.35;
    const edge = onRight ? "left" : "right";
    const opposite = onRight ? "right" : "left";
    assert.ok(
      Math.abs(shot[edge] - 0.04) < 0.009 && shot[opposite] > shot[edge],
      name +
        " " +
        id +
        " should align at the " +
        edge +
        " edge: " +
        JSON.stringify(shot),
    );
  };
  const words = new Set();
  const showChapter = async (id) => {
    await page.evaluate(
      (key) =>
        document.getElementById(key).scrollIntoView({ behavior: "instant" }),
      id,
    );
    await page.waitForFunction(
      (key) => {
        const plate = document.querySelector(".plate[data-live]");
        return (
          plate?.dataset.subject === key &&
          plate.style.getPropertyValue("--formed") === "1"
        );
      },
      id,
      { timeout: 7000 },
    );
    const canvas = await page.locator(".plate canvas").boundingBox();
    const wordCenter = (canvas.y + canvas.height / 2) / height;
    assert.ok(
      Math.abs(wordCenter - (small ? 0.29 : 0.39)) < 0.01,
      name + " raised home lettering " + id + " " + wordCenter,
    );
    assert.ok(
      canvas.width >= width * 0.96,
      name + " lettering must span viewport " + id,
    );
    assert.ok(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      name + " x-overflow " + id,
    );
    assert.equal(await page.locator(".plate-sign,.delivery-text").count(), 0);
    const word = await page.locator(".plate").getAttribute("data-word");
    assert.equal(word, id.toUpperCase());
    assert.ok(
      requests.some((src) => src.endsWith("/type/" + id + ".bin?v=" + word)),
      "Versioned mesh for " + id,
    );
    words.add(word);
    if (
      id !== "ax" &&
      (lang === "ko" || id === "education" || id === "about")
    ) {
      await page.waitForTimeout(340);
      const shot = await readBackdrop(page, "#" + id + " .chapter-copy");
      await assertWordPosition(shot, id);
      await capture(id);
    }
  };

  for (const key of [
    "infra",
    "security",
    "education",
    "advisory",
    "about",
    "contact",
    "ax",
  ]) {
    await showChapter(key);
  }
  assert.equal(
    words.size,
    7,
    name + " separate English lettering in each chapter",
  );
  // Scroll through a complete mesh swap. The photo should retain its
  // exposure and crop even when the word canvas changes dimensions.
  const photoState = () =>
    page.locator("#ax .scene-photo").evaluate((el) => {
      const css = getComputedStyle(el);
      return [
        css.opacity,
        css.maskImage,
        css.height,
        getComputedStyle(el.querySelector("img")).maskImage,
      ];
    });
  const resting = await photoState();
  await page.evaluate(() => {
    const ax = document.getElementById("ax").getBoundingClientRect().top;
    const infra = document.getElementById("infra").getBoundingClientRect().top;
    scrollBy({ top: (ax + infra) / 2, behavior: "instant" });
  });
  await page.waitForSelector(".plate[data-live]:not([data-type])", {
    state: "attached",
    timeout: 4000,
  });
  await page.waitForTimeout(380);
  assert.deepEqual(
    await photoState(),
    resting,
    name + " photo changed during CAD transition",
  );
  await showChapter("ax");
  const diagram = await page.locator(".plate").boundingBox();

  const description = await sizeOf(page.locator("#ax .chapter-copy p").nth(1));
  assert.ok(
    description >= (small ? 18 : 24),
    name + " section type " + description,
  );
  assert.ok(
    diagram.width >= (small ? height * 0.3 : width * 0.378) &&
      diagram.width <= (small ? height * 0.35 : width * 0.405),
    name + " expected the larger sculpture to fit its column",
  );
  assert.ok(
    await page
      .locator(".plate canvas")
      .evaluate((c) => c.getContext("webgl2").getError() === 0),
  );
  await page.waitForTimeout(700);
  await capture("output");
  const letters = await readBackdrop(page, "#ax .chapter-copy");
  console.log(name, letters);
  await assertWordPosition(letters, "ax");
  assert.ok(
    // The two-letter AX hits the vertical limit before the long-word width on desktop.
    Math.abs(letters.span * width - (small ? 285 : 704)) < 5,
    name + " AX should respect the projected height and width limits",
  );
  assert.ok(
    letters.behind > width && letters.dark > 0.992,
    name + " expected wide, dark lettering behind copy",
  );
  const axLink = page.locator("#ax .chapter-links a");
  assert.equal(await axLink.count(), 1);
  await axLink.click();
  await page.waitForURL((u) => u.pathname === prefix + "ax/" && !u.hash);
  assert.equal(
    await page.locator("video, .film-choices, #manufacturing").count(),
    0,
  );
  await page.goto(url + prefix + "about/");
  await page.locator(".detail-footer").scrollIntoViewIfNeeded();
  assert.equal(
    await page.locator("video, dialog, #films, .film-choices").count(),
    0,
  );
  assert.equal(
    requests.some((path) => path.includes("/films/")),
    false,
  );
  await capture("about-footer");
  // Open a fresh detail via its navigation link. Its initial paint should
  // already show the English word, with no intermediate model or toolbar.
  await page.goto(url + prefix);
  await page.locator(".passage[data-motion]").waitFor({ timeout: 4500 });
  if (small) await page.locator(".home-menu").click();
  await page.locator('#global-nav a[href="' + prefix + 'ax/"]').click();
  await page.waitForURL((u) => u.pathname === prefix + "ax/" && !u.hash);
  await page.evaluate(() => document.fonts.ready);
  const wordImage = page.locator(".detail-word img");
  await wordImage.evaluate((im) => im.decode());
  assert.equal(await page.evaluate(() => window.scrollY), 0);
  assert.equal(await wordImage.getAttribute("alt"), "AX");
  assert.ok(
    await wordImage.evaluate(
      (im) =>
        im.complete &&
        im.naturalWidth > 0 &&
        im.currentSrc.includes("/product-type/ax"),
    ),
  );
  assert.ok(await page.locator(".detail-opener h1").isVisible());
  assert.equal(
    await page
      .locator("canvas,.detail-viewer,.viewer-tools,.plate-sign,.delivery-text")
      .count(),
    0,
  );
  assert.equal(
    await page.evaluate(() =>
      performance
        .getEntriesByType("resource")
        .some((r) => /\/(objects|type)\//.test(r.name)),
    ),
    false,
  );
  await settleDetailArrival(page);
  const detail = await readBackdrop(page, ".detail-copy");
  console.log(name, "product", detail);
  await assertWordPosition(detail, "detail");
  assert.ok(
    detail.span > 0.3 && detail.span < 0.56,
    name + " product name in the hero",
  );
  await capture("detail-output");
  for (const [index, slug] of [
    "ax",
    "infra",
    "security",
    "education",
    "advisory",
  ].entries()) {
    if (index) await page.goto(url + prefix + slug + "/");
    const product = page.locator("article.product-page");
    await product.locator(".product-photo").evaluate((i) => i.decode());
    await page.evaluate(() => document.fonts.ready);
    assert.deepEqual(
      await product
        .locator(".product-photo, .detail-word")
        .evaluateAll((layers) => layers.map((layer) => getComputedStyle(layer).animationName)),
      ["product-background-arrival", "product-lettering-arrival"],
    );
    await settleDetailArrival(page);
    assert.equal(await product.getAttribute("data-product"), slug);
    assert.equal(await product.locator(".product-values h2").count(), 3);
    assert.equal(await product.locator(".product-scope h3").count(), 3);
    assert.equal(
      await product.locator("video,canvas,details,button").count(),
      0,
    );
    const heading = await product.locator("h1").boundingBox();
    const button = await product
      .locator(".detail-actions .home-contact-link")
      .boundingBox();
    assert.ok(
      button.y > heading.y + heading.height &&
        button.y + button.height <= height + 1,
      name + " first-screen inquiry",
    );
    if (small) {
      const scopeButton = await product.locator(".scope-link").boundingBox();
      assert.ok(
        Math.abs(button.y - scopeButton.y) < 1 &&
          button.height >= 44 && scopeButton.height >= 44,
        name + " aligned service actions",
      );
    }
    assert.ok(
      await product.evaluate(
        (el) =>
          document.documentElement.scrollWidth <= innerWidth &&
          !Array.from(el.querySelectorAll("*")).some((n) =>
            ["fixed", "sticky"].includes(getComputedStyle(n).position),
          ),
      ),
    );
    await capture(slug + "-product");

    await checkFramedPhoto(page, product.locator(".work-photo-frame"));
    await capture(slug + "-work-photo");

    await product.locator(".scope-link").click();
    await page.waitForFunction(() => {
      const scope = document.querySelector(".product-scope").getBoundingClientRect();
      const header = document.querySelector(".topbar").getBoundingClientRect();
      return location.hash === "#inquiry" && scope.top >= header.bottom - 1 && scope.top < innerHeight;
    });
    await product.locator(".product-cta a").click();
    await page.waitForURL(
      (u) =>
        u.pathname === prefix + "contact/" &&
        u.searchParams.get("topic") === slug &&
        u.hash === "#inquiry",
    );
    await page.waitForFunction(
      (topic) => document.querySelector('form.inquiry select[name="topic"]')?.value === topic,
      slug,
    );
    if (slug === "ax") {
      await page.locator('form.inquiry select[name="topic"]').selectOption("infra");
      await page.waitForFunction(() => new URLSearchParams(location.search).get("topic") === "infra");
      const nextLocale = lang === "ko" ? "en" : "ko";
      const nextPrefix = lang === "ko" ? "/en/" : "/";
      await page.locator(`.language-toggle a[lang="${nextLocale}"]`).click();
      await page.waitForURL((u) =>
        u.pathname === nextPrefix + "contact/" &&
        u.searchParams.get("topic") === "infra" &&
        u.hash === "#inquiry");
      await page.waitForFunction(() => document.querySelector('form.inquiry select[name="topic"]')?.value === "infra");
    }
  }
  // About and contact keep their reading column and share the service motion.
  for (const slug of ["about", "contact"]) {
    await page.goto(url + prefix + slug + "/");
    await page.evaluate(() => document.fonts.ready);
    const article = page.locator(`.detail-story[data-visual="${slug}"]`);
    await article.locator(".article-hero-photo").evaluate((image) => image.decode());
    assert.deepEqual(
      await article.locator(".article-hero-photo, .detail-word").evaluateAll((layers) =>
        layers.map((layer) => getComputedStyle(layer).animationName)),
      ["product-background-arrival", "product-lettering-arrival"],
    );
    if (await page.evaluate(() => CSS.supports("animation-composition: add"))) {
      assert.match(
        await article.locator(".article-photo-frame").evaluate((el) => getComputedStyle(el).animationName),
        /article-photo-arrival/,
      );
    }
    await settleDetailArrival(page);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await capture(slug + "-detail");
    await checkFramedPhoto(page, article.locator(".article-photo-frame"));
    await capture(slug + "-framed-photo");
    if (slug === "contact") {
      await article.locator("#inquiry").evaluate((el) => el.scrollIntoView({ behavior: "instant" }));
      const form = article.locator("form.inquiry");
      await page.waitForFunction(() => {
        const select = document.querySelector("form.inquiry select[name=topic]");
        return select && !select.matches(":disabled");
      });
      assert.equal(await form.evaluate((el) => el.checkValidity()), false);
      if (small) {
        const [send, email, copy] = await form.locator(".detail-actions > *").evaluateAll(
          (items) => items.map((item) => {
            const { y, width, height } = item.getBoundingClientRect();
            return { y, width, height };
          }),
        );
        assert.ok(send.height >= 56 && send.width > email.width + copy.width);
        assert.ok(Math.abs(email.y - copy.y) < 1 && email.height >= 44 && copy.height >= 44);
        const consent = await form.locator(".inquiry-privacy label").boundingBox();
        assert.ok(consent.height >= 44, name + " consent touch target");
      }
      await capture("contact-inquiry");
    }
  }
  // The project method keeps its original static reading layout.
  await page.goto(url + prefix + "method/");
  await page.evaluate(() => document.fonts.ready);
  const article = page.locator("article.detail-story");
  assert.equal(await article.count(), 1);
  await article.locator(".article-photo").evaluate((img) => img.decode());
  const positions = () =>
    article.evaluate((root) =>
      Array.from(
        root.querySelectorAll(
          ".detail-word,.article-photo,.steps,.detail-close",
        ),
        (node) => {
          const rect = node.getBoundingClientRect();
          return [rect.x, rect.y + scrollY, rect.width, rect.height];
        },
      ),
    );
  const initial = await positions();
  await page.mouse.move(width * 0.12, height * 0.28);
  await page.mouse.move(width * 0.86, height * 0.68, { steps: 5 });
  await page
    .locator("#approach")
    .evaluate((el) => el.scrollIntoView({ behavior: "instant" }));
  await capture("article-photo");
  await page
    .locator(".steps")
    .evaluate((el) => el.scrollIntoView({ behavior: "instant" }));
  await capture("article-body");
  assert.deepEqual(
    await positions(),
    initial,
    name + " article content should stay in normal flow",
  );
  assert.ok(
    await article.evaluate((root) => {
      const body = root.querySelector(".detail-step p");
      const style = getComputedStyle(body);
      return (
        body.offsetWidth <= 750 &&
        parseFloat(style.lineHeight) / parseFloat(style.fontSize) >= 1.7 &&
        !Array.from(root.querySelectorAll("*")).some((n) =>
          ["fixed", "sticky"].includes(getComputedStyle(n).position),
        )
      );
    }),
    name + " article reading layout",
  );
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(url + prefix);
  await page.waitForTimeout(300);
  assert.equal(await page.locator(".passage[data-motion]").count(), 0);
  assert.equal(await page.locator(".plate-sign,.delivery-text").count(), 0);
  assert.ok(await page.locator("#ax h2").isVisible());
  assert.ok(await page.locator("#ax .chapter-links a").isVisible());
  await page.goto(url + prefix + "ax/");
  assert.deepEqual(
    await page
      .locator(".product-photo, .detail-word, .work-photo-frame, .work-photo")
      .evaluateAll((layers) => layers.map((layer) => getComputedStyle(layer).animationName)),
    ["none", "none", "none", "none"],
  );
  assert.equal(
    await page.locator(".work-photo-frame").evaluate((el) => getComputedStyle(el).borderTopWidth),
    "1px",
  );
  for (const slug of ["about", "contact"]) {
    await page.goto(url + prefix + slug + "/");
    assert.deepEqual(
      await page.locator(".article-hero-photo, .detail-word, .article-photo-frame, .article-photo")
        .evaluateAll((layers) => layers.map((layer) => getComputedStyle(layer).animationName)),
      ["none", "none", "none", "none"],
    );
  }
  await page.close();
  report.push({
    lang,
    width,
    height,
    title,
    body,
    description,
    diagram: diagram.width,
    logo: logo.width,
    wordWidth: letters.span * width,
    caption,
    benefitLuma: backdrop.mean,
    wordFraction: letters.span,
    rightMargin: letters.right,
    overlap: letters.behind,
    dark: letters.dark,
    detailWordWidth: detail.span * width,
  });
  console.log("Verified", name);
};
// Check both orientations on the same touch page, including the shortest
// supported viewport. The dock is fixed while each chapter scrolls beneath it.
async function checkPhone(lang) {
  const page = await browser.newPage({
    viewport: { width: 320, height: 568 },
    isMobile: true,
    hasTouch: true,
    deviceScaleFactor: 2,
  });
  page.on("pageerror", (e) => errors.push(e.message));
  try {
    await page.goto(url + (lang === "ko" ? "/" : "/en/"));
    await page.waitForSelector(".passage[data-motion]");
    await page.evaluate(() => document.fonts.ready);
    for (const [width, height] of [
      [320, 568],
      [568, 320],
      [844, 390],
      [390, 844],
      [768, 1024],
    ]) {
      await page.setViewportSize({ width, height });
      const name = lang + " " + width + "x" + height;
      const menu = page.locator(".home-menu");
      if (await menu.isVisible()) {
        await menu.tap();
        const last = await page.locator(".nav a").last().boundingBox();
        assert.ok(
          last && last.y + last.height <= height,
          name + " clipped menu",
        );
        const cta = await page.locator(".home-hero-actions .home-contact-link").boundingBox();
        if (width <= 720 && cta && cta.y > last.y + last.height + 25) {
          const original = page.url();
          await page.touchscreen.tap(cta.x + 10, cta.y + cta.height / 2);
          await page.waitForFunction(() => document.querySelector(".home-menu").getAttribute("aria-expanded") === "false");
          assert.equal(page.url(), original, name + " backdrop blocks the underlying CTA");
        } else {
          await menu.tap();
        }
      }
      const issues = await page.evaluate(async () => {
        await document.fonts.ready;
        const box = (q) => document.querySelector(q).getBoundingClientRect();
        const foot = box(".passage-foot");
        const issues = [];
        if (document.documentElement.scrollWidth > innerWidth)
          issues.push("overflow");
        if (
          foot.bottom > innerHeight + 1 ||
          box(".home-hero-actions").bottom > foot.top
        )
          issues.push("intro controls");
        for (const section of document.querySelectorAll(".home-section")) {
          const copy = section
            .querySelector(".chapter-copy")
            .getBoundingClientRect();
          if (copy.bottom - section.getBoundingClientRect().top > foot.top)
            issues.push(section.id);
        }
        return issues;
      });
      assert.deepEqual(issues, [], name + " mobile fit " + issues.join(", "));
    }
  } finally {
    await page.close();
  }
}
async function checkLetterDock(width, height) {
  const touch = width <= 720;
  const page = await browser.newPage({
    viewport: { width, height },
    isMobile: touch,
    hasTouch: touch,
  });
  const requests = [];
  try {
    // Reuse a local test letter and never contact the letter service.
    await page.route("https://letter.jjgo.io/api/**", (route) => {
      requests.push(route.request().url());
      return route.abort();
    });
    await page.addInitScript(() => {
      sessionStorage.setItem("jjgo.visit.arrived", "1");
      sessionStorage.setItem("jjgo.visit.ready", "1");
      sessionStorage.setItem("jjgo.visit.opened", "1");
      sessionStorage.setItem("jjgo.visit.letter", JSON.stringify({
        note: { day: "2026-12-31", letter: "화면 동작 확인용 편지입니다." },
        locale: "ko",
        openId: "local-ui-test",
      }));
    });

    async function checkEnvelope(nudge) {
      assert.equal(await nudge.locator(".jj-info").count(), 0);
      const result = await nudge.evaluate((el) => {
        const envelope = el.querySelector(".jj-envelope");
        const dismiss = el.querySelector(".jj-dismiss");
        const a = envelope.getBoundingClientRect();
        const b = dismiss.getBoundingClientRect();
        const artwork = el.querySelector(".jj-fold").getBoundingClientRect();
        const points = [
          [a.left + 2, a.top + 2],
          [a.right - 2, a.top + 2],
          [a.left + a.width / 2, a.top + a.height / 2],
          [a.right - 2, a.bottom - 2],
          [a.left + 2, a.bottom - 2],
        ];
        return {
          width: a.width,
          height: a.height,
          artworkWidth: artwork.width,
          artworkHeight: artwork.height,
          separate: a.right <= b.left,
          unobstructed: points.every(([x, y]) => envelope.contains(document.elementFromPoint(x, y))),
          right: a.right - 3,
          centerY: a.top + a.height / 2,
        };
      });
      assert.ok(
        result.width >= 44 && result.height >= 44 &&
        result.artworkWidth >= 40 && result.artworkHeight >= 24 &&
        result.separate && result.unobstructed,
        `${width}x${height}: ${JSON.stringify(result)}`,
      );
      if (touch) await page.touchscreen.tap(result.right, result.centerY);
      else await page.mouse.click(result.right, result.centerY);
      await page.locator("#jj-letter:popover-open").waitFor();
      assert.equal(await page.locator(".jj-letter-disclosure, .jj-forecast-credit").count(), 0);
      assert.match(await page.locator(".jj-letter-note a").getAttribute("href"), /^\/letter-info\.html#/);
      await page.locator(".jj-close").click();
      await page.locator("#jj-letter:popover-open").waitFor({ state: "hidden" });
    }
    await page.goto(url + "/");
    await page.locator(".passage-foot .jj-nudge").waitFor();
    await page.locator(".home-outcomes-link").click();
    await page.waitForFunction(
      () => Math.abs(document.querySelector("#outcomes").getBoundingClientRect().top) < 2,
    );
    assert.ok(await page.locator(".passage-scroll").isVisible());
    assert.ok(
      await page.locator(".passage-foot .jj-nudge").evaluate((el) => {
        const item = el.getBoundingClientRect();
        const foot = el.closest(".passage-foot").getBoundingClientRect();
        return item.left >= foot.left - 1 && item.right <= foot.right + 1 &&
          item.top >= foot.top - 1 && item.bottom <= foot.bottom + 1;
      }),
      "the letter stays inside the home controls",
    );
    await checkEnvelope(page.locator(".passage-foot .jj-nudge"));
    await page.locator('.guide-links a[href="/ax/"]').click();
    await page.locator(".detail-letter-slot .jj-nudge").waitFor();
    await settleDetailArrival(page);
    await page.locator(".product-cta").evaluate((el) =>
      el.scrollIntoView({ behavior: "instant", block: "center" }),
    );
    assert.ok(
      await page.locator(".detail-letter-slot .jj-nudge").evaluate((el) => {
        const header = el.closest(".topbar").getBoundingClientRect();
        const letter = el.getBoundingClientRect();
        return Math.abs(header.top) < 2 && letter.top >= header.top &&
          letter.bottom <= header.bottom && document.documentElement.scrollWidth <= innerWidth;
      }),
      "the letter remains in the sticky header, clear of the inquiry CTA",
    );
    const headerLetter = page.locator(".detail-letter-slot .jj-nudge");
    await checkEnvelope(headerLetter);
    if (!touch) await headerLetter.hover();
    await headerLetter.locator(".jj-dismiss").click();
    await headerLetter.waitFor({ state: "detached" });
    assert.deepEqual(requests, []);
  } finally {
    await page.close();
  }
}

async function checkPageTransition(viewport, reducedMotion) {
  const page = await browser.newPage({ viewport, reducedMotion });
  try {
    await page.addInitScript(() => {
      window.navigationMotion = { revealed: false, active: false };
      window.addEventListener("pagereveal", (event) => {
        const transition = event.viewTransition;
        const result = window.navigationMotion = {
          revealed: true,
          active: Boolean(transition),
          ready: false,
          finished: false,
        };
        if (!transition) return;
        transition.ready.then(() => {
          result.ready = true;
          const incoming = getComputedStyle(document.documentElement, "::view-transition-new(root)");
          const header = getComputedStyle(document.documentElement, "::view-transition-group(jjgo-navigation)");
          result.animation = incoming.animationName;
          result.duration = incoming.animationDuration;
          result.headerAnimation = header.animationName;
        }).catch((error) => { result.error = String(error); });
        transition.finished.then(() => { result.finished = true; });
      });
    });
    await page.goto(url + "/ax/");
    await page.evaluate(() => document.fonts.ready);
    await page.locator(".detail-word img").evaluate((image) => image.decode());
    await settleDetailArrival(page);
    if (viewport.width <= 960) {
      await page.locator(".home-menu").click();
    }
    await page.locator('#global-nav a[href="/infra/"]').click();
    await page.waitForURL(url + "/infra/");

    if (await page.evaluate(() => "onpagereveal" in window)) {
      await page.waitForFunction(() => window.navigationMotion.revealed);
      if (reducedMotion === "reduce") {
        assert.equal(await page.evaluate(() => window.navigationMotion.active), false);
      } else {
        assert.equal(await page.evaluate(() => window.navigationMotion.active), true);
        await page.waitForFunction(() => window.navigationMotion.finished || window.navigationMotion.error);
        const result = await page.evaluate(() => window.navigationMotion);
        assert.deepEqual(result, {
          revealed: true,
          active: true,
          ready: true,
          finished: true,
          animation: "jjgo-page-arrival",
          duration: "0.28s",
          headerAnimation: "none",
        });
      }
    }

    assert.equal(await page.locator(".product-page").getAttribute("data-product"), "infra");
  } finally {
    await page.close();
  }
}

async function checkGradientReflection() {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
    reducedMotion: "no-preference",
  });
  try {
    await page.goto(url + "/?gradient=static");
    const hero = page.locator(".home-hero .title-accent[data-reflection]");
    await hero.waitFor();
    assert.equal(await hero.evaluate((el) => getComputedStyle(el).animationName), "jjgo-reflection-flow");
    const firstPosition = await hero.evaluate((el) => getComputedStyle(el).backgroundPosition);
    await page.waitForFunction((initial) => {
      const el = document.querySelector(".home-hero .title-accent");
      return getComputedStyle(el).backgroundPosition !== initial;
    }, firstPosition);

    const box = await hero.boundingBox();
    await page.mouse.move(box.x + 4, box.y + box.height / 2);
    await page.waitForFunction(() => {
      const style = getComputedStyle(document.querySelector(".home-hero .title-accent"));
      return parseFloat(style.getPropertyValue("--reflection-x")) < 30 &&
        parseFloat(style.getPropertyValue("--reflection-strength")) > 0.6;
    });
    await page.mouse.move(box.x + box.width - 4, box.y + box.height / 2);
    await page.waitForFunction(() => {
      const style = getComputedStyle(document.querySelector(".home-hero .title-accent"));
      return parseFloat(style.getPropertyValue("--reflection-x")) > 75;
    });

    await page.goto(url + "/security/");
    const subheading = page.locator(".work-areas h3 .title-accent").first();
    await subheading.evaluate((el) => el.scrollIntoView({ behavior: "instant", block: "center" }));
    await page.locator(".work-areas h3 .title-accent[data-reflection]").first().waitFor();
    assert.equal(await subheading.evaluate((el) => getComputedStyle(el).animationDuration), "9s");

    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.waitForFunction(() => !document.querySelector("[data-reflection]"));
    assert.equal(await subheading.evaluate((el) => getComputedStyle(el).animationName), "none");
  } finally {
    await page.close();
  }

  const mobile = await browser.newPage({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    reducedMotion: "no-preference",
  });
  try {
    await mobile.goto(url + "/security/");
    const title = mobile.locator(".detail-copy h1 .title-accent[data-reflection]");
    await title.waitFor();
    assert.equal(await title.evaluate((el) => getComputedStyle(el).animationName), "jjgo-reflection-flow");
    assert.equal(await title.evaluate((el) => getComputedStyle(el).getPropertyValue("--reflection-strength").trim()), "0");
  } finally {
    await mobile.close();
  }
}

try {
  const config = process.env.JJGO_CHROME
    ? { executablePath: process.env.JJGO_CHROME }
    : { channel: "chrome" };
  browser = await chromium.launch({ ...config, headless: true });
  for (const lang of ["ko", "en"]) {
    for (const [width, height] of [
      [1440, 900],
      [390, 844],
    ])
      await check(lang, width, height);
    await checkPhone(lang);
  }
  await checkLetterDock(1000, 800);
  await checkLetterDock(390, 844);
  await checkLetterDock(320, 568);
  await checkPageTransition({ width: 1440, height: 900 }, "no-preference");
  await checkPageTransition({ width: 390, height: 844 }, "no-preference");
  await checkPageTransition({ width: 390, height: 844 }, "reduce");
  await checkGradientReflection();
  assert.deepEqual(errors, []);
  console.log("All owner feedback checks passed.");
} finally {
  await writeFile(
    folder + "/measurements.json",
    JSON.stringify({ report, errors }, null, 2),
  );
  await browser?.close();
  server.closeAllConnections();
  server.close();
}
