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
          "기업이 쌓아온 지식과 경험을 바탕으로 판단을 지원하는 AI 직원을 구축합니다. 기업에 맞춘 AI 인프라, 보안 설계, 실무 교육과 기술 자문을 제공합니다.",
        ]
      : [
          "Enterprise AI built around your workflow | JJGO",
          "We build AI teammates that draw on your company’s knowledge and experience to support your decisions, with tailored infrastructure, security design, practical training and technical advisory services.",
        ];
  if (id !== "home" && isProduct(id)) {
    const offer = products[locale][id];
    return {
      title: "JJGO " + labels[locale][id] + " | " + offer.title,
      description: offer.intro.replaceAll("\n", " "),
    };
  }
  if (id === "about") {
    return {
      title: locale === "ko"
        ? "기술과 함께 걸어온 20년, 엔지니어 경력 | JJGO"
        : "20 years of engineering experience | JJGO",
      description: locale === "ko"
        ? "클라우드와 데이터센터 설계, 의료 AI와 보안 등 엔지니어의 경력과 프로젝트 기여를 소개합니다."
        : "Explore our engineering experience and project contributions across cloud and data center design, medical AI and security.",
    };
  }
  return {
    title: id === "home" ? home[0] : copy[locale][id].title.replaceAll("\n", " ") + " | JJGO",
    description: id === "home" ? home[1] : copy[locale][id].intro,
  };
}
