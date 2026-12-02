import type { ReactNode } from "react";
import Link from "next/link";

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={`section-heading section-heading-${align}`}>
      <div className="eyebrow"><span />{eyebrow}</div>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

export function CtaBanner({
  title,
  description,
  href = "/contact-us",
  linkText = "Talk to our team",
}: {
  title: string;
  description: string;
  href?: string;
  linkText?: string;
}) {
  return (
    <section className="cta-section">
      <div className="cta-card">
        <div className="cta-copy">
          <span className="eyebrow">LET’S MOVE FORWARD</span>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
        <Link className="button button-primary" href={href}>
          {linkText}<span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}

export function CheckList({ children }: { children: ReactNode }) {
  return <ul className="check-list">{children}</ul>;
}
