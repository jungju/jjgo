import { ProductPage } from "./product-page";
import { isProduct, type ArticleSection } from "./products";
import { ContactLink } from "./contact-link";
import { ArrowLeft, ChevronRight } from "lucide-react";
import { type Section, type SiteLocale, labels, pathFor } from "./site-spec";
import { copy } from "./copy";
import { SiteLayout } from "./site-layout";
import { Wordmark } from "./wordmark";
import { modelWords, letteringUrl } from "./deliverables";
import { acceptance } from "./acceptance";
import { Experience } from "./experience";

import { Inquiry } from "./inquiry";

export function Detail({
  locale,
  section,
}: {
  locale: SiteLocale;
  section: Section;
}) {
  const ko = locale === "ko";
  return (
    <SiteLayout page={section} locale={locale}>
      {isProduct(section) ? (
        <ProductPage locale={locale} section={section} />
      ) : (
        <Article locale={locale} section={section} />
      )}
      <footer className="detail-footer">
        <a
          href={pathFor(locale, "home")}
          aria-label={ko ? "JJGO 홈" : "JJGO home"}
        >
          <Wordmark />
        </a>
        <a href={pathFor(locale, "home") + "#outcomes"}>
          <ArrowLeft aria-hidden size={19} />
          {ko ? "전체 서비스 보기" : "View all services"}
        </a>
      </footer>
    </SiteLayout>
  );
}

function Article({
  locale,
  section,
}: {
  locale: SiteLocale;
  section: ArticleSection;
}) {
  const ko = locale === "ko";
  const data = copy[locale][section];
  const contact = section === "contact";
  const recipient = process.env.JJGO_INQUIRY_TO?.trim() || "contact@jjgo.io";
  const closingCopy = (
    <>
      <h2>{data.closingTitle}</h2>
      {data.outcome.map((line) => (
        <p key={line}>{line}</p>
      ))}
    </>
  );
  const action = contact
    ? "#inquiry"
    : pathFor(locale, "contact") +
      "?topic=" +
      (section === "method" ? "advisory" : section);
  return (
    <article className="detail-story" aria-labelledby="article-title">
      <header className="detail-opener">
        <picture className="detail-word">
          <source
            media="(max-aspect-ratio: 11/10)"
            srcSet={letteringUrl(
              "/lettering/" + section + "-small.webp",
              section,
            )}
          />
          <img
            aria-hidden="true"
            alt={modelWords[section]}
            src={letteringUrl("/lettering/" + section + ".webp", section)}
            width="1850"
            height="1087"
            fetchPriority="high"
          />
        </picture>
        <div className="detail-copy">
          <nav
            className="home-kicker breadcrumb"
            aria-label={ko ? "현재 위치" : "Breadcrumb"}
          >
            <a href={pathFor(locale, "home")}>{ko ? "홈" : "Home"}</a>
            <ChevronRight size={16} aria-hidden />
            <span aria-current="page">{labels[locale][section]}</span>
          </nav>
          <h1 id="article-title">{data.title}</h1>
          <p>{data.intro}</p>
          <div className="detail-actions">
            <ContactLink
              label={
                contact
                  ? ko
                    ? "문의 작성"
                    : "Start an inquiry"
                  : ko
                    ? "프로젝트 문의"
                    : "Discuss a project"
              }
              href={action}
            />
            {contact && (
              <a className="business-mail" href={"mailto:" + recipient}>
                {recipient}
              </a>
            )}
          </div>
        </div>
      </header>
      {section === "about" && <Experience locale={locale} />}
      <div id="approach">
        <img
          className="article-photo"
          src={"/examples/" + section + ".webp"}
          alt=""
          width={619}
          height={409}
          loading="lazy"
        />
        <div className="steps">
          {data.steps.map((step) => (
            <section className="detail-step" key={step.title}>
              <h2>{step.title}</h2>
              {step.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </section>
          ))}
        </div>
      </div>
      {section !== "contact" && (
        <section className="signoff" id="signoff">
          <h2>{data.reviewTitle}</h2>
          <ol>
            {acceptance[locale][section].map(({ question, evidence }) => (
              <li key={question}>
                <h3>{question}</h3>
                <p>{evidence}</p>
              </li>
            ))}
          </ol>
        </section>
      )}
      <section className="detail-close" id="inquiry">
        {contact ? (
          <Inquiry locale={locale} recipient={recipient}>
            {closingCopy}
          </Inquiry>
        ) : (
          <>
            {closingCopy}
            <ContactLink
              label={ko ? "프로젝트 문의" : "Discuss a project"}
              href={action}
            />
          </>
        )}
      </section>
    </article>
  );
}
