import { letteringUrl } from "./deliverables";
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
  const { emphasis } = product;
  const productName = labels[locale][section];
  const { icons, alt } = visuals[section];
  const action = pathFor(locale, "contact") + "?topic=" + section;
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
        <picture className="detail-word">
          <source
            media="(max-aspect-ratio:11/10)"
            srcSet={letteringUrl(
              "/product-type/" + section + "-small.webp",
              section,
            )}
          />
          <img
            aria-hidden="true"
            alt={productName}
            src={letteringUrl("/product-type/" + section + ".webp", section)}
            width="1850"
            height="1087"
          />
        </picture>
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
              <AccentText text={product.headline} accent={emphasis.headline} />
            </h1>
            <p className="product-intro">
              <AccentText text={product.intro} accent={emphasis.intro} body />
            </p>
            <div className="detail-actions">
              <ContactLink href={action} label={product.action} />
              <a className="scope-link" href="#inquiry">
                {ko ? "제공 범위" : "What’s included"}{" "}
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
      <section className="product-use" id="approach">
        <div className="product-inner use-grid">
          <div className="use-copy">
            <p className="home-kicker">{product.work.label}</p>
            <h2>
              <AccentText text={product.work.title} accent={emphasis.work} />
            </h2>
            <div className="work-photo-frame">
              <div className="work-photo-window">
                <img
                  className="work-photo"
                  src={"/examples/" + section + ".webp"}
                  alt={alt[locale]}
                  width={619}
                  height={409}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          </div>
          <div className="work-areas">
            {product.work.areas.map(([heading, description]) => (
              <section key={heading}>
                <h3>
                  <span className="title-accent">{heading}</span>
                </h3>
                <p>{description}</p>
              </section>
            ))}
          </div>
        </div>
      </section>
      <section id="inquiry" className="product-scope product-inner">
        <div>
          <p className="home-kicker">{ko ? "제공 범위" : "What’s included"}</p>
          <h2>
            <AccentText text={product.scope} accent={emphasis.scope} />
          </h2>
          <p>
            <AccentText text={product.proof} accent={emphasis.proof} body />
          </p>
        </div>
        <ul>
          {product.deliverables.map(([title, body]) => (
            <li key={title}>
              <ClipboardCheck aria-hidden size={23} strokeWidth={1.5} />
              <div>
                <h3>
                  <span className="title-accent">{title}</span>
                </h3>
                <p>{body}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
      <section className="product-cta">
        <div className="product-inner">
          <div>
            <h2>
              <AccentText text={product.closing} accent={emphasis.closing} />
            </h2>
            <p>
              <AccentText text={product.prompt} accent={emphasis.prompt} body />
            </p>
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
