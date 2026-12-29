import { ArrowUpRight } from "lucide-react";
import { pathFor, type SiteLocale } from "../site-spec";
import { productIds, productNames } from "../catalog";
import { products } from "../products";
export function Outcomes({ locale }: { locale: SiteLocale }) {
  return (
    <section
      className="outcomes"
      id="outcomes"
      aria-labelledby="benefits-title"
    >
      <div className="benefit-content">
        <h2 id="benefits-title">
          {locale === "ko" ? "딱 필요한 만큼." : "Just what you need."}
        </h2>
        <p>
          {locale === "ko"
            ? "구축부터 기술 자문까지, 필요한 서비스를 선택하세요."
            : "Choose the service you need, from AI development to technical advice."}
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
