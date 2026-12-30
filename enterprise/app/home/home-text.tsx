export function HomeText({
  text,
  accent,
  body = false,
}: {
  text: string;
  accent: string;
  body?: boolean;
}) {
  const index = text.indexOf(accent);
  if (index < 0) return text;

  return (
    <>
      {text.slice(0, index)}
      <span className={body ? "home-body-accent" : "home-title-accent"}>
        {accent}
      </span>
      {text.slice(index + accent.length)}
    </>
  );
}
