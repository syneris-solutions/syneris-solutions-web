"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const BODY_CONTENT =
  "main > section:not(.home-hero):not(.page-hero), main.not-found-page > .not-found-card";

export default function BodyMotion() {
  const pathname = usePathname();

  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>(BODY_CONTENT);

    if (
      targets.length === 0 ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window) ||
      typeof Element.prototype.animate !== "function"
    ) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }

          entry.target.animate(
            [
              { opacity: 0, transform: "translate3d(0, 20px, 0)" },
              { opacity: 1, transform: "translate3d(0, 0, 0)" },
            ],
            {
              duration: 560,
              easing: "cubic-bezier(0.2, 0.7, 0.2, 1)",
            },
          );
          currentObserver.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    targets.forEach((target) => observer.observe(target));

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
