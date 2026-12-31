import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import test from "node:test";
import { parseEnv } from "node:util";

const out = new URL("../out/", import.meta.url);
const origin = "https://preview.invalid";
const sections = [
  "",
  "ax/",
  "infra/",
  "security/",
  "education/",
  "advisory/",
  "method/",
  "about/",
  "contact/",
];
const productPages = new Set([
  "ax/",
  "infra/",
  "security/",
  "education/",
  "advisory/",
]);
const bases = { ko: "/", en: "/en/" };
const pages = new Map();

function page(route) {
  if (!pages.has(route)) {
    const file = new URL(route.slice(1) + "index.html", out);
    // Keep script tags for src checks, but ignore serialized React payloads.
    const html = readFileSync(file, "utf8")
      .replace(/(<script\b[^>]*>)[\s\S]*?<\/script>/gi, "$1</script>")
      .replace(/<style\b[^>]*>[\s\S]*?<\/style>|<!--[\s\S]*?-->/gi, "");
    pages.set(route, html);
  }
  return pages.get(route);
}

function attr(tag, name) {
  return tag.match(new RegExp("\\s" + name + "=(['\"])(.*?)\\1", "i"))?.[2];
}

function checkAsset(path) {
  const file = new URL(path.slice(1), out);
  assert.ok(file.href.startsWith(out.href), path);
  const stats = statSync(file);
  assert.ok(stats.isFile() && stats.size > 0, path);
}

test("page-transition opt-in is available in the initial document head", () => {
  for (const base of Object.values(bases)) {
    for (const section of sections) {
      const file = new URL((base + section).slice(1) + "index.html", out);
      const html = readFileSync(file, "utf8");
      const head = html.match(/<head>[\s\S]*?<\/head>/)?.[0] ?? "";
      assert.match(head, /<style[^>]*>[\s\S]*?@view-transition\s*\{\s*navigation:\s*auto\s*;/);
      assert.match(head, /@media\s*\(prefers-reduced-motion:\s*reduce\)\s*\{\s*@view-transition\s*\{\s*navigation:\s*none\s*;/);
    }
  }
});

test("the 3D scene, deferred videos and typeface ship with the export", () => {
  for (const file of [
    "section.bin",
    "passage.mp4",
    "passage-small.mp4",
    "atrium.woff2",
    "jjgo-korean-medium.woff2",
    "jjgo-korean-OFL.txt",
  ]) {
    checkAsset("/atrium/" + file);
  }
});

test("all pages use the card wordmark and omit headings over the English 3D type", () => {
  const logo = readFileSync(new URL("brand/JJGO.svg", out), "utf8");
  assert.match(logo, /viewBox="0 0 522 142"/);
  assert.ok(
    logo.includes('points="330.4,41 388,41 388,62 330.4,62"'),
    "Use the approved rectangular G crossbar",
  );
  assert.equal(logo.match(/fill="#4D9088"/g)?.length, 4);
  assert.equal(logo.match(/fill="#F3F2EC"/g)?.length, 5);
  for (const base of Object.values(bases)) {
    for (const key of sections) {
      const html = page(base + key);
      assert.match(
        html,
        /<a class="brand"[^>]*>\s*<img [^>]*src="\/brand\/JJGO\.svg\?v=20261229"/,
      );
      if (key)
        assert.match(
          html,
          /<footer [^>]*>[\s\S]*?<img [^>]*src="\/brand\/JJGO\.svg\?v=20261229"/,
        );
      assert.doesNotMatch(
        html,
        /plate-sign|delivery-text|viewer-tools|detail-viewer/,
      );
      assert.doesNotMatch(
        html,
        /산출물 예시|첫 논의 주제|Example deliverable|First discussion/,
      );
    }
  }
});

test("the product and article words ship as offline meshes", () => {
  for (const slug of sections.slice(1)) {
    checkAsset("/type/" + slug.slice(0, -1) + ".bin");
    for (const base of Object.values(bases)) {
      assert.doesNotMatch(page(base + slug), /src="\/type\//);
    }
  }
});
test("menu destinations put the English word behind the headline without a model switcher", () => {
  const words = {
    ax: "AX",
    infra: "INFRA",
    education: "EDUCATION",
    advisory: "ADVISORY",
    security: "SECURITY",
    method: "METHOD",
    about: "ABOUT",
    contact: "CONTACT",
  };
  for (const base of Object.values(bases)) {
    for (const [key, word] of Object.entries(words)) {
      const html = page(base + key + "/");
      assert.ok(html.includes('alt="' + word + '"'));
      const header =
        html.match(/<nav id="global-nav"[\s\S]*?<\/nav>/)?.[0] ?? "";
      assert.deepEqual(
        Array.from(header.matchAll(/<a [^>]*>([^<]+)<\/a>/g), (m) => m[1]),
        [
          "AX",
          "INFRA",
          "SECURITY",
          "EDUCATION",
          "ADVISORY",
          "ABOUT",
          "CONTACT",
        ],
      );
      assert.doesNotMatch(
        html,
        /\/(?:objects|type)\/|<button[^>]*>\s*(?:3D|CAD|분해|산출물|Explode|Output)\s*<\/button>/,
      );
    }
  }
});
test("the retired films and their player are absent from all exports", () => {
  assert.equal(existsSync(new URL("films/", out)), false);
  for (const base of Object.values(bases)) {
    for (const slug of sections) {
      const html = page(base + slug);
      assert.doesNotMatch(
        html,
        /\/films\/|PCB|ASMR|스마트 안경|smart glasses|brand-films|브랜드 필름|film-choices|screening/i,
      );
      if (slug) assert.doesNotMatch(html, /<video\b|<dialog\b/);
      else
        assert.ok(html.includes('id="outcomes"') && html.includes('id="tour"'));
    }
  }
});
for (const [lang, base] of Object.entries(bases)) {
  for (const section of sections) {
    const route = base + section;
    test(route + " is a self-contained enterprise page", () => {
      const html = page(route);
      assert.doesNotMatch(
        html,
        /달라진 조항|제조 현장|현장 검사 과제|#manufacturing|Manufacturing examples?|Discuss an inspection project/i,
      );
      assert.equal(attr(html.match(/<html\b[^>]*>/i)?.[0] ?? "", "lang"), lang);
      assert.equal(html.match(/<h1\b/gi)?.length, 1, "one page heading");
      if (section === "") assert.match(html, /<canvas\b/i, "home tour");
      else {
        assert.doesNotMatch(
          html,
          /<canvas\b|class="plate"|자동 보기로 초기화|Restore automatic view/,
        );
        assert.match(html, /<picture class="detail-word">/);
        if (productPages.has(section)) {
          assert.ok(
            html.includes(
              'class="product-page" data-product="' +
                section.slice(0, -1) +
                '"',
            ),
          );
          assert.match(
            html,
            /<h1 id="product-title">[\s\S]*?<span class="title-accent">[^<]+<\/span>[\s\S]*?<\/h1>/,
          );
          assert.equal(html.match(/class="title-accent"/g)?.length, 13);
          assert.equal(html.match(/class="body-accent"/g)?.length, 3);
          assert.match(
            html,
            /<div class="work-photo-frame"><div class="work-photo-window"><img class="work-photo"[^>]*>/,
          );
        } else {
          assert.match(
            html,
            /<article class="detail-story" aria-labelledby="article-title"(?: data-visual="(?:about|contact)")?>/,
          );
          if (section === "method/") {
            assert.match(html, /<h1 id="article-title">[^<]+<\/h1>/);
          } else {
            assert.match(
              html,
              /<h1 id="article-title">[\s\S]*?<span class="title-accent">[^<]+<\/span>[\s\S]*?<\/h1>/,
            );
            assert.equal(
              html.match(/class="title-accent"/g)?.length,
              section === "about/" ? 11 : 5,
            );
            assert.equal(
              html.match(/class="body-accent"/g)?.length,
              section === "about/" ? 8 : 5,
            );
            assert.match(html, /<img class="article-hero-photo"[^>]*>/);
            assert.match(
              html,
              /<div class="work-photo-frame article-photo-frame"><div class="work-photo-window"><img class="article-photo"[^>]*>/,
            );
          }
        }
      }
      assert.match(html, /<title\b[^>]*>[^<]+<\/title>/i);

      const meta = html.match(/<meta\b[^>]*>/gi) ?? [];
      const copy = [
        html.replace(/<[^>]*>/g, " "),
        ...meta.map((tag) => attr(tag, "content")),
        ...Array.from(
          html.matchAll(/\s(?:aria-label|alt|title)="([^"]*)"/gi),
          (m) => m[1],
        ),
      ].join(" ");
      assert.doesNotMatch(
        copy,
        /이\s*정\s*주|대표|직접|\b(?:jungju|jeongju|founder|ceo|directly|personally)\b/i,
      );
      assert.doesNotMatch(
        copy,
        /작품|AI팀|AI Team|문의하기|\b(?:Works|Notes|Roblox|OKGo|AI Slop)\b/,
      );

      assert.doesNotMatch(
        copy,
        /우리 회사|우리 팀|우리 손으로|JJGO(?:는|가|의)|JJGO (?:builds|compares|will provide)/i,
      );
      const links = new Set();
      let email = false;
      for (const tag of html.match(/<a\b[^>]*>/gi) ?? []) {
        const href = attr(tag, "href");
        assert.ok(href, tag);
        const url = new URL(href.replaceAll("&amp;", "&"), origin + route);
        if (url.protocol === "mailto:") {
          assert.equal(section, "contact/");
          assert.equal(
            url.pathname,
            process.env.JJGO_INQUIRY_TO?.trim() || "contact@jjgo.io",
          );
          if (!url.search) continue;
          assert.ok(
            url.searchParams.get("subject") && url.searchParams.get("body"),
          );
          email = true;
          continue;
        }
        assert.equal(url.origin, origin, href);
        const path = url.pathname.replace(/\/?$/, "/");
        const destBase = path.startsWith("/en/") ? bases.en : bases.ko;
        assert.ok(sections.includes(path.slice(destBase.length)), href);
        links.add(path);
        if (url.hash) {
          const id = decodeURIComponent(url.hash.slice(1));
          assert.ok(page(path).includes('id="' + id + '"'), href);
        }
      }
      for (const slug of sections.filter((slug) => slug !== "method/"))
        assert.ok(links.has(base + slug), "missing link to " + base + slug);
      const twin = (lang === "ko" ? bases.en : bases.ko) + section;
      assert.ok(links.has(twin), "missing language link to " + twin);
      if (section === "contact/") assert.ok(email, "missing email link");

      for (const tag of html.match(
        /<(?:link|script|img|video|source)\b[^>]*>/gi,
      ) ?? []) {
        if (/^(canonical|alternate)$/i.test(attr(tag, "rel") ?? "")) continue;
        const srcSet =
          attr(tag, "srcset")
            ?.split(",")
            .map((s) => s.trim().split(/\s+/)[0]) ?? [];
        for (const src of [
          attr(tag, "src"),
          attr(tag, "href"),
          attr(tag, "poster"),
          ...srcSet,
        ]) {
          if (!src || src.startsWith("data:")) continue;
          const url = new URL(src, origin + route);
          assert.equal(url.origin, origin, src);
          checkAsset(url.pathname);
        }
      }
    });
  }
}

for (const [lang, base] of Object.entries(bases)) {
  test(
    lang + " opens at the unbranded entrance and leads with customer value",
    () => {
      const styledHtml = page(base);
      assert.equal(styledHtml.match(/class="title-accent"/g)?.length, 11);
      assert.equal(styledHtml.match(/class="body-accent"/g)?.length, 11);
      // Accent spans are purely presentational. Verify the existing copy across
      // their inline boundaries without discarding the page's structure.
      const html = styledHtml.replace(
        /<span class="(?:title|body)-accent">([^<]+)<\/span>/g,
        "$1",
      );
      const start =
        html.match(/<section class="passage-stage"[\s\S]*?<\/section>/)?.[0] ??
        "";
      assert.match(start, /src="\/atrium\/courtyard\.webp"/);
      assert.match(start, /courtyard-small\.webp/);
      assert.match(start, /fetchPriority="high"/i);
      const title = start.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1] ?? "";
      assert.match(
        title,
        lang === "ko"
          ? /수십억 개 쉬지 않는\s+판단으로 미래를 만듭니다\./
          : /Billions of nonstop decisions\s+shape the future\./,
      );
      assert.ok(html.includes('href="#outcomes"'));
      assert.match(
        html,
        lang === "ko"
          ? /지금 가장 해결하고 싶은\s*문제는 무엇인가요\?/
          : /What problem would\s*you like to solve first\?/,
      );
      assert.match(
        start,
        lang === "ko" ? /프로젝트 문의/ : /Discuss a project/,
      );
      assert.ok(
        html.indexOf('id="outcomes"') < html.indexOf('id="home-capabilities"'),
      );
      assert.doesNotMatch(
        html,
        /role="tab|<details|<summary|다음 장면|Next scene|chapter-example/,
      );
      const guide =
        html.match(/<nav class="guide-links"[\s\S]*?<\/nav>/)?.[0] ?? "";
      assert.deepEqual(
        Array.from(guide.matchAll(/<a href="([^"]+)"/g), (m) => m[1]),
        ["ax", "infra", "security", "education", "advisory"].map(
          (id) => base + id + "/",
        ),
      );
      assert.doesNotMatch(
        html,
        /작게 검증하고|증설이 필요한지부터|Test one workflow|Do you need more hardware/,
      );
      assert.match(
        start,
        lang === "ko"
          ? /이질감 없는 혁신/
          : /Seamless innovation/,
      );
      assert.match(
        start,
        lang === "ko"
          ? /새로운 도구를 배우거나 업무 방식을 바꿀 필요 없이, 지금 쓰는 시스템에 AI를 더해 업무 효율을 높입니다\./
          : /We bring AI into the systems you already use to improve efficiency, without requiring you to learn new tools or change how you work\./,
      );
      assert.match(
        start,
        lang === "ko"
          ? /비즈니스의 골든타임,\s+완벽한 자산 보호/
          : /Business-critical moments,\s+complete asset protection/,
      );
      assert.match(
        start,
        lang === "ko"
          ? /인터넷과 분리된 사내망에 AI를 구축하고, 정보 접근과 보안 상태를 지속적으로 모니터링합니다\./
          : /We deploy AI on your internal network, isolated from the internet, and continuously monitor information access and security\./,
      );
      assert.match(
        html,
        lang === "ko" ? /정교한 맞춤/ : /Precisely tailored/,
      );
      assert.match(
        html,
        lang === "ko"
          ? /AI 구축부터 기술 자문까지, 기업에 꼭 필요한 서비스를 선택하세요\./
          : /From AI implementation to technical advice, choose the services your business needs\./,
      );
      assert.match(
        html,
        lang === "ko"
          ? /진짜 AI 교육/
          : /Real AI training/,
      );

      assert.match(
        html.match(/<section[^>]*id="ax"[\s\S]*?<\/section>/)?.[0] ?? "",
        lang === "ko"
          ? /20년의 기술 노하우로,\s*자연스러운 AX/
          : /20 years of expertise,\s*seamless AI transformation/,
      );
      assert.match(
        start,
        lang === "ko"
          ? /기업의 지속 가능한 성장을 위해\s+경영진 수준의 인사이트를 제공하는 AI 직원을 만들어 드립니다\./
          : /We build AI teammates that deliver executive-level insights for your company’s sustainable growth\./,
      );
      assert.doesNotMatch(html, /엑셀에 한 번|Once in Excel/);
      assert.match(
        html,
        lang === "ko"
          ? /대규모 클라우드, 플랫폼 서비스, SI, 보안·컴플라이언스 경험을 바탕으로 기업의 AI 전환을 지원합니다\./
          : /We help enterprises adopt AI, drawing on experience in large-scale cloud, platform services, systems integration, security, and compliance\./,
      );
      assert.doesNotMatch(html, /\bPCB\b|\bASMR\b|\/films\//i);
    },
  );
  test(lang + " provides tangible checks in every service", () => {
    for (const name of sections.slice(1)) {
      const html = page(base + name);
      if (!productPages.has(name) && name !== "contact/") {
        const review =
          html.match(
            /<section class="signoff"[^>]*>[\s\S]*?<\/section>/,
          )?.[0] ?? "";
        assert.equal(
          review.match(/<li>/g)?.length,
          3,
          name + " should answer three acceptance questions",
        );
        assert.equal(review.match(/<h3>/g)?.length, 3);
      }
      const file = name.slice(0, -1);
      for (const suffix of ["", "-small"]) {
        const path =
          (productPages.has(name) ? "/product-type/" : "/lettering/") +
          file +
          suffix +
          ".webp";
        assert.ok(
          html.includes(path + "?v=" + file.toUpperCase()),
          name + " versioned lettering on entry",
        );
        checkAsset(path);
      }
    }
  });
}

test("details explain the work without sample cases, simulated quotes or sample tables", () => {
  for (const base of Object.values(bases)) {
    for (const name of sections) {
      const html = page(base + name);
      assert.doesNotMatch(
        html,
        /첫 문의|기밀 문서|Leave out confidential|initial inquiry/i,
      );
      if (!name) continue;
      const image = "/examples/" + name.slice(0, -1) + ".webp";
      checkAsset(image);
      assert.ok(html.includes(image));
      assert.doesNotMatch(
        html,
        /<blockquote|<figcaption|class="sample"|활용 예시|예제|가정해 보|예로 들어|\b(?:example|sample|suppose|use case)\b/i,
      );
      if (productPages.has(name)) {
        const work =
          html.match(/<div class="work-areas">[\s\S]*?<\/div>/)?.[0] ?? "";
        assert.equal(work.match(/<h3>/g)?.length, 3);
      }
    }
  }
});

test("the home guide links to complete services without intermediate decisions", () => {
  for (const [lang, base] of Object.entries(bases)) {
    for (const id of sections.slice(1)) {
      const html = page(base + id);
      assert.match(html, /<nav class="home-kicker breadcrumb"/);
      assert.ok(html.includes('href="' + base + '#outcomes"'));
      if (productPages.has(id)) {
        const key = id.slice(0, -1);
        const value =
          html.match(
            /<section class="product-values[^>]*>[\s\S]*?<\/section>/,
          )?.[0] ?? "";
        assert.equal(value.match(/<h2>/g)?.length, 3);
        const scope =
          html.match(
            /<section id="inquiry" class="product-scope[\s\S]*?<\/section>/,
          )?.[0] ?? "";
        assert.equal(scope.match(/<h3>/g)?.length, 3);
        assert.equal(
          html.split('href="' + base + "contact/?topic=" + key + '#inquiry"').length -
            1,
          2,
        );
        assert.ok(html.includes('href="#inquiry"'));
        assert.doesNotMatch(html, /class="detail-step"|class="signoff"/);
      } else assert.ok((html.match(/class="detail-step"/g)?.length ?? 0) >= 3);

      assert.doesNotMatch(html, /<details|<summary|role="tab/);
    }
    assert.match(
      page(base + "method/"),
      lang === "ko" ? /검수 기준/ : /acceptance criteria/i,
    );
    assert.match(page(base + "ax/"), /API/);
    assert.match(page(base + "advisory/"), /CTO/);
    const education = page(base + "education/");
    assert.match(education, lang === "ko" ? /검토 기준/ : /review criteria/);
    assert.match(
      education,
      lang === "ko" ? /교육 전후 비교 기록/ : /Before-and-after results/,
    );
    assert.match(page(base + "infra/"), /GPU/);
  }
});

test("engineering experience is distinct from company age or certification", () => {
  for (const [lang, base] of Object.entries(bases)) {
    const about = page(base + "about/");
    for (const word of lang === "ko"
      ? ["20년간", "대기업", "GPU Infra", "의료 AI", "HIPAA", "방산 AX"]
      : [
          "20 years",
          "large enterprises",
          "GPU infrastructure",
          "medical AI",
          "HIPAA",
          "defense",
        ]) {
      assert.ok(about.includes(word), word);
    }
    assert.match(page(base + "security/"), /HIPAA/);
    assert.doesNotMatch(
      about + page(base + "security/"),
      /HIPAA[- ]?(인증|certified|compliant)|15년간 GPU/i,
    );
  }
});

test("about lists personal experience separately from customer relationships", () => {
  for (const [lang, base] of Object.entries(bases)) {
    const html = page(base + "about/");
    const block =
      html.match(/<section class="experience"[\s\S]*?<\/section>/)?.[0] ?? "";
    assert.equal(block.match(/<dt>/g)?.length, 4);
    assert.match(
      block,
      lang === "ko"
        ? /안랩<\/dt><dd>클라우드 보안/
        : /AhnLab<\/dt><dd>Cloud security/,
    );
    assert.doesNotMatch(block, /<img|<svg|고객사|파트너사|clients|partners/i);
    assert.doesNotMatch(html, /대전대|Daejeon University/i);
  }
});

test("both contact forms require consent and prevent native GET submission before hydration", () => {
  for (const [lang, base] of Object.entries(bases)) {
    const html = page(base + "contact/");
    const form = html.match(/<form\b[^>]*>[\s\S]*?<\/form>/i)?.[0] ?? "";
    assert.equal(attr(form, "method"), "post");
    assert.match(attr(form, "class") || "", /\bph-no-capture\b/);
    assert.match(form, /<fieldset\b[^>]*\bdisabled\b/i);
    const controls = form.match(/<(?:input|select|textarea)\b[^>]*>/gi) ?? [];
    const field = name => controls.find(tag => attr(tag, "name") === name) ?? "";
    for (const name of ["topic", "name", "email", "message", "consent"]) {
      assert.match(field(name), /\srequired\b/i, name);
    }
    assert.doesNotMatch(field("company"), /\srequired\b/i);
    for (const [name, max] of Object.entries({company:75, name:70, email:254, message:800})) {
      assert.equal(attr(field(name), "maxlength"), String(max));
    }
    assert.equal(attr(field("email"), "type"), "email");
    assert.equal(attr(field("consent"), "type"), "checkbox");
    assert.doesNotMatch(field("consent"), /\schecked\b/i);
    assert.match(field("website"), /\shidden\b/i);
    assert.match(form, lang === "ko" ? /90일/ : /90 days/);
    assert.doesNotMatch(html, /접수\s*번호|reference number/i);
    assert.match(form, /<button\b[^>]*type="submit"/i);
    assert.match(form, lang === "ko" ? /문의 보내기/ : /Send inquiry/);
  }
});

test("inquiries identify the business without personal registration data", () => {
  for (const base of Object.values(bases)) {
    const html = page(base + "contact/");
    assert.ok(html.includes("제이제이고(JJGo)"));
    assert.doesNotMatch(html, /수신자 없이|unaddressed draft/);
    for (const section of sections) {
      assert.doesNotMatch(
        page(base + section),
        /\b\d{3}-\d{2}-\d{5}\b|010-\d{4}-\d{4}/,
      );
    }
  }
});

test("private registration settings stay out of the browser bundle", () => {
  const file = new URL("../.env.local", import.meta.url);
  const local = existsSync(file) ? parseEnv(readFileSync(file, "utf8")) : {};
  const privateFields = [
    local.JJGO_BUSINESS_NUMBER,
    local.JJGO_PROPRIETOR,
  ].filter(Boolean);
  const forbidden = privateFields.flatMap((v) => [
    v,
    v.replaceAll("-", ""),
    encodeURIComponent(v),
  ]);
  for (const name of readdirSync(out, { recursive: true })) {
    if (!/\.(html|css|js|txt|json|svg|xml)$/i.test(name)) continue;
    const body = readFileSync(new URL(name.replaceAll("\\", "/"), out), "utf8");
    assert.ok(
      !forbidden.some((value) => body.includes(value)),
      "Private registration information in export",
    );
  }
});
