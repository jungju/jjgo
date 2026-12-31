import {
  ArrowDown,
  ArrowUpRight,
  ChevronRight,
  ClipboardCheck,
  FileSearch,
  GraduationCap,
  Workflow,
  Server,
  Database,
  Gauge,
  Scale,
  FileCheck,
  ChartNoAxesCombined,
  KeyRound,
  ListChecks,
  Network,
  ShieldCheck,
  Users,
} from "lucide-react";
import { ContactLink } from "./contact-link";
import { AccentText } from "./accent-text";
import { FramedPhoto } from "./framed-photo";
import { DetailWord } from "./detail-word";
import { products, type Product } from "./products";
import { labels, pathFor, type SiteLocale } from "./site-spec";

const visuals = {
  infra: {
    icons: [Gauge, Server, Database],
    alt: {
      ko: "데이터센터의 서버와 광케이블",
      en: "Server racks and fibre cables in a data centre",
    },
  },
  advisory: {
    icons: [Scale, FileCheck, ChartNoAxesCombined],
    alt: {
      ko: "두 평가 자료의 그래프를 비교하는 장면",
      en: "A reviewer comparing two sets of measurements",
    },
  },
  ax: {
    icons: [Workflow, FileSearch, Network],
    alt: {
      ko: "회의실에서 업무 자료를 검토하는 모습",
      en: "A team reviewing documents in a meeting room",
    },
  },
  education: {
    icons: [GraduationCap, FileSearch, Users],
    alt: {
      ko: "문서 검색 흐름을 함께 그려 보는 실습",
      en: "Participants mapping out a search exercise",
    },
  },
  security: {
    icons: [KeyRound, ListChecks, ShieldCheck],
    alt: {
      ko: "출입 권한을 확인하는 카드 단말기",
      en: "An access reader checking an entry pass",
    },
  },
};

export function ProductPage({
  locale,
  section,
}: {
  locale: SiteLocale;
  section: Product;
}) {
  const ko = locale === "ko";
  const product = products[locale][section];
  const productName = labels[locale][section];
  const { icons, alt } = visuals[section];
  const action = pathFor(locale, "contact") + "?topic=" + section + "#inquiry";
  return (
    <article
      className="product-page"
      data-product={section}
      aria-labelledby="product-title"
    >
      <header className="detail-opener">
        <img
          className="product-photo"
          alt=""
          src={"/editorial/" + section + ".webp"}
          width="1024"
          height="760"
          fetchPriority="high"
        />
        <DetailWord section={section} product />
        <div className="product-inner">
          <div className="detail-copy">
            <nav
              className="home-kicker breadcrumb"
              aria-label={ko ? "현재 위치" : "Breadcrumb"}
            >
              <a href={pathFor(locale, "home")}>{ko ? "홈" : "Home"}</a>
              <ChevronRight size={15} aria-hidden />
              <span aria-current="page">JJGO {productName}</span>
            </nav>
            <p className="product-kind">{product.title}</p>
            <h1 id="product-title">
              <AccentText text={product.headline} accent={product.headline.split("\n").at(-1) || product.headline} />
            </h1>
            <p className="product-intro">
              <AccentText text={product.intro} accent={product.introAccent} body />
            </p>
            <div className="detail-actions">
              <ContactLink href={action} label={product.heroAction || product.action} />
              <a className="scope-link" href="#inquiry">
                {product.scopeAction}{" "}
                <ArrowDown size={17} aria-hidden />
              </a>
            </div>
          </div>
        </div>
      </header>
      <section
        className="product-values product-inner"
        aria-label={ko ? "도입 이점" : "Benefits"}
      >
        {product.benefits.map(([title, body], i) => {
          const Icon = icons[i];
          return (
            <div key={title}>
              <Icon size={30} strokeWidth={1.5} aria-hidden />
              <h2>
                <span className="title-accent">{title}</span>
              </h2>
              <p>{body}</p>
            </div>
          );
        })}
      </section>
      <section className="product-use" id="approach" aria-labelledby="examples-title">
        <div className="product-inner use-grid">
          <div className="use-copy">
            {product.examples.title && <p className="home-kicker">{product.examples.label}</p>}
            <h2 id="examples-title">
              <span className="title-accent">{product.examples.title || product.examples.label}</span>
            </h2>
            <FramedPhoto src={"/examples/" + section + ".webp"} alt={alt[locale]} />
          </div>
          <div className="work-areas">
            {product.examples.items.map((item) => (
              <section key={item.title}>
                {item.label && <p className="product-sub-label">{item.label}</p>}
                <h3>
                  <span className="title-accent">{item.title}</span>
                </h3>
                {item.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </section>
            ))}
          </div>
        </div>
        {product.examples.closing && (
          <div className="product-inner product-example-note">
            <p className="title-accent">{product.examples.closing}</p>
          </div>
        )}
      </section>
      <section id="inquiry" className="product-technical product-inner" aria-labelledby="technical-title">
        <div>
          <p className="home-kicker">{product.scopeAction}</p>
          <h2 id="technical-title">
            <span className="title-accent">{product.technical.title}</span>
          </h2>
          {product.technical.intro.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
        <div className="work-areas technical-areas">
          {product.technical.items.map((item) => (
            <section key={item.label}>
              <p className="product-sub-label">{item.label}</p>
              <h3><span className="title-accent">{item.title}</span></h3>
              {item.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {item.topics && <ul className="technical-topics">{item.topics.map((topic) => <li key={topic}>{topic}</li>)}</ul>}
              {item.tags && <p className="technical-tags">{item.tags}</p>}
            </section>
          ))}
        </div>
      </section>
      <section id="verification" className="product-verification">
        <div className="product-scope product-inner">
          <div>
            <p className="home-kicker">{product.verification.label}</p>
            <h2><span className="title-accent">{product.verification.title}</span></h2>
            <p>{product.verification.intro}</p>
          </div>
          <ul>
            {product.verification.items.map(([title, body]) => (
              <li key={title}>
                <ClipboardCheck aria-hidden size={23} strokeWidth={1.5} />
                <div>
                  <h3><span className="title-accent">{title}</span></h3>
                  <p>{body}</p>
                </div>
              </li>
            ))}
          </ul>
          {product.verification.closing && (
            <div className="product-verification-note">
              {product.verification.closing.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          )}
        </div>
      </section>
      <section className="product-cta">
        <div className="product-inner">
          <div>
            <h2>
              <span className="title-accent">{product.closing}</span>
            </h2>
            {product.prompt.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <a href={action}>
            {product.action}
            <ArrowUpRight size={21} aria-hidden />
          </a>
        </div>
      </section>
    </article>
  );
}
