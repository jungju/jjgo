import { ArrowUpRight } from "lucide-react";
export function ContactLink({ href, label }: { href: string; label: string }) {
  return (
    <a href={href} className="home-contact-link">
      <span className="contact-title">{label}</span>
      <span className="contact-arrow" aria-hidden="true">
        <ArrowUpRight strokeWidth={1.55} size={24} />
        <ArrowUpRight strokeWidth={1.55} size={24} />
      </span>
    </a>
  );
}
