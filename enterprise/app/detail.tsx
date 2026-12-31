import { ProductPage } from "./product-page";
import { isProduct, type ArticleSection } from "./products";
import { ContactLink } from "./contact-link";
import { AccentText } from "./accent-text";
import { FramedPhoto } from "./framed-photo";
import { DetailWord } from "./detail-word";
import { ArrowLeft, ChevronRight } from "lucide-react";
import { type Section, type SiteLocale, labels, pathFor } from "./site-spec";
import { copy } from "./copy";
import { SiteLayout } from "./site-layout";
import { Wordmark } from "./wordmark";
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
  const emphasis =
    section === "method" ? undefined : copy[locale][section].emphasis;
  const contact = section === "contact";
  const recipient = process.env.JJGO_INQUIRY_TO?.trim() || "contact@jjgo.io";
  const closingCopy = (
    <>
      <h2>
        {emphasis ? (
          <AccentText text={data.closingTitle} accent={emphasis.closingTitle} />
        ) : (
          data.closingTitle
        )}
      </h2>
      {data.outcome.map((line, index) => {
        const accent = emphasis?.outcome[index];
        return (
          <p key={line}>
            {accent ? <AccentText text={line} accent={accent} body /> : line}
          </p>
        );
      })}
    </>
  );
  const action = contact
    ? "#inquiry"
    : pathFor(locale, "contact") +
      "?topic=" +
      (section === "method" ? "advisory" : section) +
      "#inquiry";
  return (
    <article
      className="detail-story"
      aria-labelledby="article-title"
      data-visual={emphasis ? section : undefined}
    >
      <header className="detail-opener">
        {emphasis && (
          <img
            className="article-hero-photo"
            src={"/editorial/" + section + ".webp"}
            alt=""
            width="1024"
            height="760"
            fetchPriority="high"
          />
        )}
        <DetailWord section={section} />
        <div className="detail-copy">
          <nav
            className="home-kicker breadcrumb"
            aria-label={ko ? "현재 위치" : "Breadcrumb"}
          >
            <a href={pathFor(locale, "home")}>{ko ? "홈" : "Home"}</a>
            <ChevronRight size={16} aria-hidden />
            <span aria-current="page">{labels[locale][section]}</span>
          </nav>
          {section === "about" && (
            <p className="about-career-label">{ko ? "엔지니어 경력" : "Engineering career"}</p>
          )}
          <h1 id="article-title">
            {emphasis ? (
              <AccentText text={data.title} accent={emphasis.title} />
            ) : (
              data.title
            )}
          </h1>
          <p>
            {emphasis ? (
              <AccentText text={data.intro} accent={emphasis.intro} body />
            ) : (
              data.intro
            )}
          </p>
          {section === "about" && copy[locale].about.introMore.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <div className="detail-actions">
            <ContactLink
              label={
                contact
                  ? ko
                    ? "프로젝트 문의"
                    : "Discuss a project"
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
        {emphasis ? (
          <FramedPhoto
            src={"/examples/" + section + ".webp"}
            alt=""
            article
            eager={contact}
          />
        ) : (
          <img
            className="article-photo"
            src={"/examples/" + section + ".webp"}
            alt=""
            width={619}
            height={409}
            loading="lazy"
          />
        )}
        <div className="steps">
          {data.steps.map((step, stepIndex) => (
            <section className="detail-step" key={step.title}>
              <h2>
                {emphasis ? (
                  <span className="title-accent">{step.title}</span>
                ) : (
                  step.title
                )}
              </h2>
              {step.body.map((paragraph, paragraphIndex) => {
                const accent = emphasis?.steps[stepIndex]?.[paragraphIndex];
                return (
                  <p key={paragraph}>
                    {accent ? (
                      <AccentText text={paragraph} accent={accent} body />
                    ) : (
                      paragraph
                    )}
                  </p>
                );
              })}
            </section>
          ))}
        </div>
      </div>
      {section !== "contact" && (
        <section className="signoff" id="signoff">
          <h2>
            {emphasis ? (
              <span className="title-accent">{data.reviewTitle}</span>
            ) : (
              data.reviewTitle
            )}
          </h2>
          <ol>
            {acceptance[locale][section].map(({ question, evidence }) => (
              <li key={question}>
                <h3>
                  {emphasis ? (
                    <span className="title-accent">{question}</span>
                  ) : (
                    question
                  )}
                </h3>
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
