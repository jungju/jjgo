import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isProduct, products } from "./products";
import { copy } from "./copy";
import { productIds } from "./catalog";
import { modelWords } from "./deliverables";
export const sections = [...productIds, "about", "contact"] as const;
// Keep the original time study available at its direct address.
const routes = [...sections, "method"] as const;
export type Section = (typeof routes)[number];
export type PageName = Section | "home";
export type SiteLocale = "ko" | "en";
export const labels = { ko: modelWords, en: modelWords };
export function localizedSitePath(locale: SiteLocale, path: string) {
  return (locale === "ko" ? "" : "/en") + path;
}
export function pathFor(locale: SiteLocale, id: PageName) {
  return localizedSitePath(locale, id === "home" ? "/" : "/" + id + "/");
}
export function checkSection(value: string): Section {
  const found = routes.find((key) => key === value);
  if (!found) notFound();
  return found;
}
export type DetailProps = { params: Promise<{ section: string }> };
export function staticSections() {
  return routes.map((section) => ({ section }));
}
export function pageMeta(locale: SiteLocale, id: PageName): Metadata {
  const home =
    locale === "ko"
      ? [
          "기업별 업무에 맞춘 AI 구축 | JJGO",
          "기존 업무 시스템과 문서 양식, 결재 절차, 접근 권한에 맞춰 AI 에이전트를 설계하고 구축합니다. AI 인프라 설계, 보안 진단, 실무 교육과 기술 자문을 제공합니다.",
        ]
      : [
          "Enterprise AI built around your workflow | JJGO",
          "We build document agents around your existing systems, approval processes and access rules. We also offer infrastructure design, security reviews, hands-on training and technical advisory services.",
        ];
  if (id !== "home" && isProduct(id)) {
    const offer = products[locale][id];
    return {
      title: "JJGO " + labels[locale][id] + " | " + offer.title,
      description: offer.intro,
    };
  }
  return {
    title: id === "home" ? home[0] : copy[locale][id].title + " | JJGO",
    description: id === "home" ? home[1] : copy[locale][id].intro,
  };
}
