import { ArrowUpRight } from "lucide-react";
import { pathFor, type SiteLocale } from "../site-spec";
import { productIds, productNames } from "../catalog";
import { products } from "../products";
import { AccentText } from "../accent-text";
export function Outcomes({ locale }: { locale: SiteLocale }) {
  return (
    <section
      className="outcomes"
      id="outcomes"
      aria-labelledby="benefits-title"
    >
      <div className="benefit-content">
        <h2 id="benefits-title">
          <AccentText
            text={locale === "ko" ? "정교한 맞춤" : "Precisely tailored"}
            accent={locale === "ko" ? "맞춤" : "tailored"}
          />
        </h2>
        <p>
          <AccentText
            text={
              locale === "ko"
                ? "AI 구축부터 기술 자문까지, 기업에 꼭 필요한 서비스를 선택하세요."
                : "From AI implementation to technical advice, choose the services your business needs."
            }
            accent={
              locale === "ko"
                ? "기업에 꼭 필요한 서비스"
                : "services your business needs"
            }
            body
          />
        </p>
        <nav className="guide-links" aria-labelledby="benefits-title">
          {productIds.map((id) => {
            return (
              <a key={id} href={pathFor(locale, id)}>
                <span>{productNames[id]}</span>
                <strong>{products[locale][id].title}</strong>
                <ArrowUpRight size={22} aria-hidden />
              </a>
            );
          })}
        </nav>
      </div>
    </section>
  );
}
