"use client";

import { preload } from "react-dom";
import { letteringUrl, modelWords } from "./deliverables";
import type { Section } from "./site-spec";

const compact = "(max-aspect-ratio: 11/10)";

export function DetailWord({
  section,
  product = false,
}: {
  section: Section;
  product?: boolean;
}) {
  const folder = product ? "/product-type/" : "/lettering/";
  const desktop = letteringUrl(folder + section + ".webp", section);
  const mobile = letteringUrl(folder + section + "-small.webp", section);

  preload(mobile, { as: "image", fetchPriority: "high", media: compact });
  preload(desktop, {
    as: "image",
    fetchPriority: "high",
    media: "not all and (max-aspect-ratio: 11/10)",
  });

  return (
    <picture className="detail-word">
      <source media={compact} srcSet={mobile} />
      <img
        aria-hidden="true"
        alt={modelWords[section]}
        src={desktop}
        width="1850"
        height="1087"
        fetchPriority="high"
      />
    </picture>
  );
}
