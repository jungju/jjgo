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
          "기업의 기존 업무와 의사결정을 지원하는 AI 직원을 구축합니다. 기업에 맞춘 AI 인프라, 보안 설계, 실무 교육과 기술 자문을 제공합니다.",
        ]
      : [
          "Enterprise AI built around your workflow | JJGO",
          "We build AI teammates for your existing workflows and business decisions, with tailored infrastructure, security design, practical training and technical advisory services.",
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
