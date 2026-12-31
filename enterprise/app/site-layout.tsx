import type { ReactNode } from "react";
import { LanguageToggle } from "./language-toggle";
import { HomeMenu } from "./home/home-menu";
import { Wordmark } from "./wordmark";
import { VisitLetter } from "./visit-letter";
import { GradientReflection } from "./gradient-reflection";
import {
  type SiteLocale,
  type PageName,
  labels,
  pathFor,
  sections,
} from "./site-spec";
export function SiteLayout({
  locale,
  page,
  children,
}: {
  locale: SiteLocale;
  page: PageName;
  children: ReactNode;
}) {
  const ko = locale === "ko";
  return (
    <div
      className={"site " + (page === "home" ? "landing" : "detail")}
      lang={locale}
    >
      {/* The same tone curve on the courtyard, lobby and editorial photographs
          prevents a color jump where the render blends into WebGL. */}
      <svg
        width="0"
        height="0"
        className="grade-defs"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <filter
            id="architectural-grade"
            colorInterpolationFilters="sRGB"
            x="0%"
            y="0%"
            width="100%"
            height="100%"
          >
            <feColorMatrix
              type="matrix"
              values=".706 .31 -.016 0 0
              .254 .643 .103 0 0
              .286 .176 .532 0 0
              0 0 0 1 0"
            />
            <feComponentTransfer>
              <feFuncR type="table" tableValues=".004 .184 .421 .721 .986" />
              <feFuncG type="table" tableValues=".012 .286 .538 .766 .982" />
              <feFuncB type="table" tableValues=".016 .274 .518 .749 .958" />
            </feComponentTransfer>
          </filter>
        </defs>
      </svg>
      <a className="skip-link" href="#main-content">
        {ko ? "본문으로 이동" : "Skip to content"}
      </a>
      <header className="topbar">
        <a
          className="brand"
          href={pathFor(locale, "home")}
          aria-label={ko ? "JJGO 홈" : "JJGO home"}
        >
          <Wordmark />
        </a>
        <HomeMenu locale={locale} />
        <nav
          id="global-nav"
          className="nav"
          aria-label={ko ? "주 메뉴" : "Main menu"}
        >
          {sections.map((key) => (
            <a
              key={key}
              aria-current={key === page ? "page" : undefined}
              href={pathFor(locale, key)}
            >
              {labels[locale][key]}
            </a>
          ))}
        </nav>
        <div className="header-tools">
          {page !== "home" && page !== "contact" && (
            <div className="detail-letter-slot">
              <VisitLetter locale={locale} page={page} />
            </div>
          )}
          <LanguageToggle
            locale={locale}
            koPath={pathFor("ko", page)}
            enPath={pathFor("en", page)}
          />
        </div>
      </header>
      <main id="main-content" tabIndex={-1}>
        {children}
      </main>
      <GradientReflection />
    </div>
  );
}
