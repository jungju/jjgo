import type { SiteLocale } from "./site-spec";
import { AccentText } from "./accent-text";

const experience = {
  ko: [
    ["카카오", "GPU 인프라와 클라우드 플랫폼 운영"],
    ["엔씨소프트", "사내 클라우드 개발과 운영 총괄"],
    ["안랩", "클라우드 보안과 자동화"],
    ["KT", "IPTV 광고 솔루션 설계와 개발 참여"],
  ],
  en: [
    ["Kakao", "GPU infrastructure and cloud platform operations"],
    ["NCSOFT", "Led private cloud development and operations"],
    ["AhnLab", "Cloud security and automation"],
    ["KT", "Contributed to IPTV advertising software design and development"],
  ],
} as const;

export function Experience({ locale }: { locale: SiteLocale }) {
  return (
    <section
      className="experience"
      id="experience"
      aria-labelledby="experience-title"
    >
      <h2 id="experience-title">
        <AccentText
          text={
            locale === "ko"
              ? "엔지니어의 주요 경력과 프로젝트 기여"
              : "Engineering experience and project contributions"
          }
          accent={
            locale === "ko"
              ? "주요 경력과 프로젝트 기여"
              : "experience and project contributions"
          }
        />
      </h2>
      <dl>
        {experience[locale].map(([org, role]) => (
          <div key={org}>
            <dt>{org}</dt>
            <dd>{role}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
