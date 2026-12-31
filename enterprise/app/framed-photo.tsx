export function FramedPhoto({
  src,
  alt,
  article = false,
  eager = false,
}: {
  src: string;
  alt: string;
  article?: boolean;
  eager?: boolean;
}) {
  return (
    <div
      className={
        article ? "work-photo-frame article-photo-frame" : "work-photo-frame"
      }
    >
      <div className="work-photo-window">
        <img
          className={article ? "article-photo" : "work-photo"}
          src={src}
          alt={alt}
          width={619}
          height={409}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : undefined}
          decoding="async"
        />
      </div>
    </div>
  );
}
