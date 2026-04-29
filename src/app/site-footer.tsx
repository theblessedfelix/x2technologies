import Image from "next/image";
import Link from "next/link";
import { ContactTrigger } from "./contact-modal";
import { solutions } from "./solutions/data";

function SocialIcon({ type }: { type: "instagram" | "twitter" | "facebook" }) {
  if (type === "instagram") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="5" y="5" width="14" height="14" rx="4" />
        <circle cx="12" cy="12" r="3.2" />
        <path d="M16.8 7.3h.1" />
      </svg>
    );
  }

  if (type === "facebook") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M14.5 8.2H16V5.6c-.7-.1-1.4-.2-2.1-.2-2.1 0-3.5 1.3-3.5 3.6v2H8v2.9h2.4v5.7h3v-5.7h2.3l.4-2.9h-2.7V9.3c0-.7.3-1.1 1.1-1.1z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20 6.7c-.6.3-1.2.5-1.9.6.7-.4 1.1-1 1.4-1.8-.7.4-1.4.7-2.1.8A3.2 3.2 0 0 0 12 9.1c0 .3 0 .5.1.8A9.2 9.2 0 0 1 5.4 6.5a3.2 3.2 0 0 0 1 4.3c-.5 0-1-.2-1.5-.4 0 1.6 1.1 2.9 2.6 3.2-.5.1-1 .1-1.5.1.4 1.3 1.6 2.2 3.1 2.2A6.5 6.5 0 0 1 4 17.3a9.2 9.2 0 0 0 5 1.5c6 0 9.4-5.1 9.2-9.7.7-.4 1.3-1 1.8-1.6z" />
    </svg>
  );
}

export function SiteFooter() {
  return (
    <footer className="footer" id="contact">
      <div className="footer-main">
        <div className="footer-brand">
          <Image src="/logo.png" alt="X2 Technologies" width={118} height={118} />
          <p className="footer-tagline">
            Strategic IT partnerships for cloud, security, infrastructure, procurement, and digital product delivery.
          </p>
          <div className="social-block">
            <p>Connect with us</p>
            <div className="socials" aria-label="Social links">
              <a href="#" aria-label="Instagram">
                <SocialIcon type="instagram" />
              </a>
              <a href="#" aria-label="Twitter">
                <SocialIcon type="twitter" />
              </a>
              <a href="#" aria-label="Facebook">
                <SocialIcon type="facebook" />
              </a>
            </div>
          </div>
        </div>
        <nav className="footer-links" aria-label="Footer solutions">
          <h2>Solutions</h2>
          {solutions.map((solution) => (
            <Link href={`/solutions/${solution.slug}`} key={solution.slug}>
              {solution.title}
            </Link>
          ))}
        </nav>
        <nav className="footer-links" aria-label="Footer company">
          <h2>Company</h2>
          <Link href="/about">About X2</Link>
          <Link href="/use-cases">Use Cases</Link>
          <Link href="/#clients">Client Network</Link>
          <Link href="/#partners">Global Partners</Link>
          <Link href="/">Home</Link>
        </nav>
        <div className="footer-action">
          <p className="footer-label">Need a technology partner?</p>
          <h2>Let&apos;s plan your next IT move.</h2>
          <p>
            Talk to X2 about Microsoft 365, cybersecurity, support, procurement, or a custom platform for your team.
          </p>
          <ContactTrigger className="footer-cta">Start a conversation</ContactTrigger>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2026 X2 Technologies. All rights reserved.</p>
        <a href="#top" className="back-to-top" aria-label="Back to top">
          <span>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 7l6 8H6l6-8z" />
            </svg>
          </span>
          Back to top
        </a>
      </div>
    </footer>
  );
}
