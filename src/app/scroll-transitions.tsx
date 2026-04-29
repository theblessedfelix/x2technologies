"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const revealSelectors = [
  "main > section",
  ".footer",
  ".strength-item",
  ".service-card",
  ".solution-directory-card",
  ".process-grid article",
  ".related-grid a",
  ".use-case-card",
  ".principle-grid article",
  ".about-stats article",
  ".capability-list a",
  ".contact-page-card",
  ".footer-brand",
  ".footer-links",
  ".footer-action",
  ".hero-visual",
  ".about-visual",
  ".about-story-visual",
  ".solution-deliverables",
  ".solution-detail-hero aside"
];

export function ScrollTransitions() {
  const pathname = usePathname();

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      document.documentElement.classList.add("motion-reduced");
      return;
    }

    const elements = Array.from(document.querySelectorAll<HTMLElement>(revealSelectors.join(",")));

    document.documentElement.classList.add("motion-ready");

    elements.forEach((element, index) => {
      element.classList.add("reveal");
      element.classList.remove("is-visible");
      element.style.setProperty("--reveal-delay", `${(index % 6) * 55}ms`);
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      {
        rootMargin: "0px 0px -10% 0px",
        threshold: 0.12
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => {
      observer.disconnect();
      elements.forEach((element) => {
        element.classList.remove("reveal", "is-visible");
        element.style.removeProperty("--reveal-delay");
      });
    };
  }, [pathname]);

  return null;
}
