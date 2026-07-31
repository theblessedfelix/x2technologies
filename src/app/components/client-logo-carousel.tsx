"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useCallback } from "react";

type ClientLogo = {
  src: string;
  alt: string;
};

type ClientLogoCarouselProps = {
  logos: ClientLogo[];
};

export function ClientLogoCarousel({ logos }: ClientLogoCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const isHoveredRef = useRef(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  // Repeat logos array 3 times for continuous seamless looping
  const duplicatedLogos = [...logos, ...logos, ...logos];

  const pauseAutoScroll = useCallback(() => {
    setIsPaused(true);
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    timeoutRef.current = setTimeout(() => {
      timeoutRef.current = null;
      if (!isHoveredRef.current) {
        setIsPaused(false);
      }
    }, 4000);
  }, []);

  const handlePrev = () => {
    const container = scrollRef.current;
    if (!container) return;
    pauseAutoScroll();

    const singleSetWidth = container.scrollWidth / 3;
    if (container.scrollLeft <= 20) {
      container.scrollLeft = singleSetWidth + container.scrollLeft;
    }

    container.scrollBy({ left: -320, behavior: "smooth" });
  };

  const handleNext = () => {
    const container = scrollRef.current;
    if (!container) return;
    pauseAutoScroll();

    const singleSetWidth = container.scrollWidth / 3;
    if (container.scrollLeft >= singleSetWidth * 2) {
      container.scrollLeft = container.scrollLeft - singleSetWidth;
    }

    container.scrollBy({ left: 320, behavior: "smooth" });
  };

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    // Set initial scroll to middle set so user can scroll left immediately
    const singleSetWidth = container.scrollWidth / 3;
    if (container.scrollLeft === 0 && singleSetWidth > 0) {
      container.scrollLeft = singleSetWidth;
    }

    let animationFrameId: number;
    let lastTimestamp: number | null = null;

    const step = (timestamp: number) => {
      if (lastTimestamp !== null && !isPaused && container) {
        const delta = timestamp - lastTimestamp;
        // Continuous auto-scroll (~45px per second)
        const distance = delta * 0.045;
        container.scrollLeft += distance;

        const currentSingleWidth = container.scrollWidth / 3;
        if (currentSingleWidth > 0 && container.scrollLeft >= currentSingleWidth * 2) {
          container.scrollLeft -= currentSingleWidth;
        }
      }
      lastTimestamp = timestamp;
      animationFrameId = requestAnimationFrame(step);
    };

    animationFrameId = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(animationFrameId);
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [isPaused]);

  return (
    <div
      className="client-carousel-wrapper"
      onMouseEnter={() => {
        isHoveredRef.current = true;
        setIsPaused(true);
      }}
      onMouseLeave={() => {
        isHoveredRef.current = false;
        if (!timeoutRef.current) {
          setIsPaused(false);
        }
      }}
    >
      <button
        type="button"
        className="client-nav-button prev"
        onClick={handlePrev}
        aria-label="Scroll clients left"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M15 18l-6-6 6-6" />
        </svg>
      </button>

      <div className="client-marquee" ref={scrollRef} aria-label="Featured clients">
        <div className="client-track">
          {duplicatedLogos.map((client, itemIndex) => (
            <div key={`${client.alt}-${itemIndex}`} className="client-logo-item">
              <Image
                src={client.src}
                alt={client.alt}
                width={230}
                height={90}
                loading="eager"
                unoptimized
              />
            </div>
          ))}
        </div>
      </div>

      <button
        type="button"
        className="client-nav-button next"
        onClick={handleNext}
        aria-label="Scroll clients right"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 6l6 6-6 6" />
        </svg>
      </button>
    </div>
  );
}
