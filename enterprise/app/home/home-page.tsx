import { ContactLink } from "../contact-link";
import { ScenePhoto } from "../scene-photo";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { SiteLayout } from "../site-layout";
import { sections, pathFor, type SiteLocale } from "../site-spec";

import { isProduct, products } from "../products";
import { productNames } from "../catalog";
import { homeCopy } from "./home-data";
import { Passage } from "./passage";
import { Outcomes } from "./outcomes";
import { AccentText } from "../accent-text";

export function HomePage({ locale }: { locale: SiteLocale }) {
  const text = homeCopy[locale],
    ko = locale === "ko";
  return (
    <SiteLayout locale={locale} page="home">
      <Passage
        locale={locale}
        intro={
          <header className="home-hero">
            <h1>
              <AccentText text={text.heroTitle} accent={text.heroTitleAccent} />
            </h1>
            <p className="home-hero-summary">
              <AccentText text={text.heroBody} accent={text.heroBodyAccent} body />
            </p>
            <div className="home-hero-actions">
              <ContactLink
                label={text.contactAction}
                href={pathFor(locale, "contact") + "#inquiry"}
              />
            </div>
          </header>
        }
      >
        <Outcomes locale={locale} />
        <div
          className="chapters"
          id="home-capabilities"
          aria-label={text.scope}
        >
          {sections.map((key) => {
            const [label, title, body, titleAccent, bodyAccent] = isProduct(key)
              ? [productNames[key], ...text.services[key]]
              : key === "about"
                ? [
                    "ABOUT",
                    text.company,
                    text.background,
                    text.companyAccent,
                    text.backgroundAccent,
                  ]
                : [
                    "CONTACT",
                    text.consultingTitle,
                    text.consultingBody,
                    text.consultingTitleAccent,
                    text.consultingBodyAccent,
                  ];
            return (
              <section
                key={key}
                id={key}
                className="home-section"
                data-section={key}
              >
                <ScenePhoto section={key} />
                <div className="chapter-copy">
                  <p className="home-kicker">{label}</p>
                  <h2>
                    <AccentText text={title} accent={titleAccent} />
                  </h2>
                  <p>
                    <AccentText text={body} accent={bodyAccent} body />
                  </p>
                  {key === "contact" ? (
                    <>
                      <ContactLink
                        label={ko ? "문의 작성" : "Start an inquiry"}
                        href={pathFor(locale, key) + "#inquiry"}
                      />
                      <footer>
                        <a href="#main-content">
                          {text.backToTop}
                          <ArrowUp size={16} />
                        </a>
                      </footer>
                    </>
                  ) : (
                    <div className="chapter-links">
                      <a className="home-link" href={pathFor(locale, key)}>
                        {isProduct(key)
                          ? products[locale][key].title
                          : text.about}
                        <ArrowUpRight size={20} />
                      </a>
                    </div>
                  )}
                </div>
              </section>
            );
          })}
        </div>
      </Passage>
    </SiteLayout>
  );
}
