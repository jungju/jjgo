import type { Section } from "./site-spec";

// Decorative concept photographs. The text, links and product examples are
// complete without the image. Never use these as client or staff portraits.
export function ScenePhoto({
  section,
  priority = false,
}: {
  section: Section;
  priority?: boolean;
}) {
  return (
    <div className="scene-photo" data-photo={section} aria-hidden="true">
      <img
        src={"/editorial/" + section + ".webp"}
        alt=""
        width={1024}
        height={760}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
      />
    </div>
  );
}
