export function FramedPhoto({
  src,
  alt,
  article = false,
}: {
  src: string;
  alt: string;
  article?: boolean;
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
          loading="lazy"
          decoding="async"
        />
      </div>
    </div>
  );
}
