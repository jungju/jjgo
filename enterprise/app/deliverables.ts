import type { Section } from "./site-spec";
// The landing animation and detail backgrounds use the same words.
export const modelWords = {
  ax: "AX",
  infra: "INFRA",
  security: "SECURITY",
  education: "EDUCATION",
  advisory: "ADVISORY",
  method: "METHOD",
  about: "ABOUT",
  contact: "CONTACT",
} as const satisfies Record<Section, string>;

// The word can change without the section slug changing. Version both
// the live mesh and the pre-rendered detail image by their actual lettering.
export function letteringUrl(path: string, section: Section) {
  return path + "?v=" + modelWords[section];
}
