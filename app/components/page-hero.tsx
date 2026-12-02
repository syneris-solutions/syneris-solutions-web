import Image from "next/image";
import type { ReactNode } from "react";
import Icon, { type IconName } from "./ui-icon";

export default function PageHero({
  eyebrow,
  title,
  description,
  imageSrc = "/images/sample.jpg",
  imageAlt,
  imagePosition = "left top",
  captionTitle,
  captionText,
  captionIcon,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  imageSrc?: string;
  imageAlt: string;
  imagePosition?: string;
  captionTitle: string;
  captionText: string;
  captionIcon: IconName;
  children?: ReactNode;
}) {
  return (
    <section className="page-hero">
      <div className="page-hero-inner">
        <div className="page-hero-copy">
          <div className="eyebrow eyebrow-on-dark">
            <span />
            {eyebrow}
          </div>
          <h1>{title}</h1>
          <p>{description}</p>
          {children}
        </div>
        <div className="page-hero-visual">
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            priority
            sizes="(max-width: 760px) 100vw, 48vw"
            style={{ objectPosition: imagePosition }}
          />
          <div className="visual-caption">
            <span className="visual-caption-icon">
              <Icon name={captionIcon} size={18} />
            </span>
            <span>
              <strong>{captionTitle}</strong>
              <small>{captionText}</small>
            </span>
          </div>
          <span className="visual-accent" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
