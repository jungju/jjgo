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

export function HomePage({ locale }: { locale: SiteLocale }) {
  const text = homeCopy[locale],
    ko = locale === "ko";
  return (
    <SiteLayout locale={locale} page="home">
      <Passage
        locale={locale}
        intro={
          <header className="home-hero">
            <h1>{text.heroTitle}</h1>
            <p className="home-hero-summary">{text.heroBody}</p>
            <div className="home-hero-actions">
              <ContactLink
                label={text.contactAction}
                href={pathFor(locale, "contact")}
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
            const [label, title, body] = isProduct(key)
              ? [productNames[key], ...text.services[key]]
              : key === "about"
                ? ["ABOUT", text.company, text.background]
                : ["CONTACT", text.consultingTitle, text.consultingBody];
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
                  <h2>{title}</h2>
                  <p>{body}</p>
                  {key === "contact" ? (
                    <>
                      <ContactLink
                        label={ko ? "문의 작성" : "Start an inquiry"}
                        href={pathFor(locale, key)}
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
