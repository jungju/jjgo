"use client";

import { useEffect, useState } from "react";
import { productIds } from "./catalog";
import type { SiteLocale } from "./site-spec";

function currentContext(koPath: string) {
  const query = new URLSearchParams();
  if (koPath === "/contact/") {
    const topic = new URLSearchParams(location.search).get("topic");
    if (topic && productIds.some((id) => id === topic)) query.set("topic", topic);
  }
  const hash = location.hash;
  const anchor =
    /^#[\w-]+$/.test(hash) && document.getElementById(hash.slice(1))
      ? hash
      : "";
  return (query.size ? "?" + query.toString() : "") + anchor;
}

export function LanguageToggle({
  locale,
  koPath,
  enPath,
}: {
  locale: SiteLocale;
  koPath: string;
  enPath: string;
}) {
  const [context, setContext] = useState("");
  useEffect(() => {
    const update = () => setContext(currentContext(koPath));
    const events = new AbortController();
    const options = { signal: events.signal };
    queueMicrotask(() => {
      if (!events.signal.aborted) update();
    });
    window.addEventListener("hashchange", update, options);
    window.addEventListener("popstate", update, options);
    window.addEventListener("jjgo:topicchange", update, options);
    return () => events.abort();
  }, [koPath]);

  return (
    <span
      className="language-toggle"
      aria-label={locale === "ko" ? "언어 선택" : "Choose language"}
    >
      <a
        data-active={locale === "ko" ? "true" : undefined}
        href={koPath + context}
        lang="ko"
        hrefLang="ko"
        aria-current={locale === "ko" ? "page" : undefined}
        onClick={(event) => {
          event.currentTarget.href = koPath + currentContext(koPath);
        }}
      >
        KO
      </a>
      <span aria-hidden="true">/</span>
      <a
        data-active={locale === "en" ? "true" : undefined}
        href={enPath + context}
        lang="en"
        hrefLang="en"
        aria-current={locale === "en" ? "page" : undefined}
        onClick={(event) => {
          event.currentTarget.href = enPath + currentContext(koPath);
        }}
      >
        EN
      </a>
    </span>
  );
}
