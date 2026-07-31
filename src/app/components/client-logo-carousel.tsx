"use client";

import Image from "next/image";
import { useState } from "react";

type ClientLogo = {
  src: string;
  alt: string;
};

type ClientLogoCarouselProps = {
  logos: ClientLogo[];
};

export function ClientLogoCarousel({ logos }: ClientLogoCarouselProps) {
  const [index, setIndex] = useState(0);

  const handlePrev = () => {
    setIndex((current) => (current === 0 ? logos.length - 1 : current - 1));
  };

  const handleNext = () => {
    setIndex((current) => (current + 1) % logos.length);
  };

  const visibleLogos = [...logos, ...logos].slice(index, index + logos.length);

  return (
    <div className="client-carousel" aria-label="Client logo carousel">
      <button type="button" className="client-nav-button" onClick={handlePrev} aria-label="Scroll clients left">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M15 18l-6-6 6-6" />
        </svg>
      </button>

      <div className="client-marquee" aria-label="Featured clients">
        <div className="client-track" style={{ transform: `translateX(-${index * 240}px)` }}>
          {visibleLogos.map((client, itemIndex) => (
            <Image key={`${client.alt}-${itemIndex}`} src={client.src} alt={client.alt} width={230} height={90} />
          ))}
        </div>
      </div>

      <button type="button" className="client-nav-button" onClick={handleNext} aria-label="Scroll clients right">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M9 6l6 6-6 6" />
        </svg>
      </button>
    </div>
  );
}
