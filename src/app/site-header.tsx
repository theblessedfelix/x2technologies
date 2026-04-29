"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ContactTrigger } from "./contact-modal";
import { solutions } from "./solutions/data";

export function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <Link className="brand" href="/" aria-label="X2 Technologies home">
        <Image src="/logo.png" alt="X2 Technologies" width={160} height={160} priority />
      </Link>

      <nav className="desktop-nav" aria-label="Primary navigation">
        <Link href="/">Home</Link>
        <Link href="/about">About</Link>
        <div className="nav-dropdown">
          <Link className="nav-dropdown-trigger" href="/solutions">
            Solutions
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="M5.5 7.5L10 12l4.5-4.5" />
            </svg>
          </Link>
          <div className="nav-mega" aria-label="Solutions menu">
            <div className="nav-mega-copy">
              <p>Solutions</p>
              <h2>Explore the ways X2 can support your technology roadmap.</h2>
              <Link href="/solutions">View all solutions</Link>
            </div>
            <div className="nav-mega-links">
              {solutions.map((solution) => (
                <Link href={`/solutions/${solution.slug}`} key={solution.slug}>
                  <span>{solution.title}</span>
                  <small>{solution.summary}</small>
                </Link>
              ))}
            </div>
          </div>
        </div>
        <Link href="/use-cases">Use Cases</Link>
        <Link href="/contact">Contact</Link>
      </nav>

      <ContactTrigger className="header-cta">Contact us</ContactTrigger>

      <button
        className="mobile-menu-button"
        type="button"
        aria-expanded={isMenuOpen}
        aria-label="Toggle navigation menu"
        onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
      >
        <span />
        <span />
        <span />
      </button>

      <div className={`mobile-nav-panel ${isMenuOpen ? "open" : ""}`}>
        <nav aria-label="Mobile navigation">
          <Link href="/" onClick={() => setIsMenuOpen(false)}>
            Home
          </Link>
          <Link href="/about" onClick={() => setIsMenuOpen(false)}>
            About
          </Link>
          <Link href="/solutions" onClick={() => setIsMenuOpen(false)}>
            Solutions overview
          </Link>
          {solutions.map((solution) => (
            <Link href={`/solutions/${solution.slug}`} key={solution.slug} onClick={() => setIsMenuOpen(false)}>
              {solution.title}
            </Link>
          ))}
          <Link href="/use-cases" onClick={() => setIsMenuOpen(false)}>
            Use Cases
          </Link>
          <Link href="/contact" onClick={() => setIsMenuOpen(false)}>
            Contact
          </Link>
        </nav>
        <ContactTrigger className="mobile-panel-cta">Contact us</ContactTrigger>
      </div>
    </header>
  );
}
