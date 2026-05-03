"use client";

import { ReactNode, useEffect, useState } from "react";

const PHONE = "+234 905 817 4050";
const EMAIL = "hello@x2technologiesltd.com";

type ContactTriggerProps = {
  children: ReactNode;
  className?: string;
};

export function ContactTrigger({ children, className }: ContactTriggerProps) {
  function handleClick() {
    window.dispatchEvent(new Event("open-contact-modal"));
  }

  return (
    <button className={className} type="button" onClick={handleClick}>
      {children}
    </button>
  );
}

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <button className="contact-copy-btn" type="button" onClick={handleCopy} aria-label={`Copy ${text}`}>
      {copied ? (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M5 13l4 4L19 7" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="9" y="9" width="13" height="13" rx="2" />
          <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
        </svg>
      )}
      <span>{copied ? "Copied!" : "Copy"}</span>
    </button>
  );
}

export function ContactModal() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const openModal = () => setIsOpen(true);
    window.addEventListener("open-contact-modal", openModal);
    return () => window.removeEventListener("open-contact-modal", openModal);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="contact-modal" role="presentation" onMouseDown={() => setIsOpen(false)}>
      <section
        aria-labelledby="contact-modal-title"
        aria-modal="true"
        className="contact-dialog"
        role="dialog"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="contact-dialog-copy">
          <p className="modal-eyebrow">Get in touch</p>
          <h2 id="contact-modal-title">Let's talk about your technology needs.</h2>
          <p>
            We're here to help you modernize, scale, and secure your IT environment.
          </p>
          <div className="modal-benefits">
            <span>Microsoft 365</span>
            <span>Cybersecurity</span>
            <span>IT Support</span>
            <span>Product Development</span>
          </div>
        </div>

        <div className="contact-info-panel">
          <button
            className="modal-close"
            type="button"
            aria-label="Close"
            onClick={() => setIsOpen(false)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M7 7l10 10M17 7L7 17" />
            </svg>
          </button>

          <p className="contact-info-heading">Reach us directly</p>

          <div className="contact-info-items">
            <div className="contact-info-item">
              <div className="contact-info-icon">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M6.6 10.8a15.3 15.3 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24c1.12.37 2.33.57 3.6.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C9.4 21 3 14.6 3 7a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.27.2 2.48.57 3.6a1 1 0 0 1-.25 1L6.6 10.8z" />
                </svg>
              </div>
              <div className="contact-info-detail">
                <span className="contact-info-label">Phone</span>
                <a className="contact-info-value" href={`tel:${PHONE.replace(/\s/g, "")}`}>{PHONE}</a>
              </div>
              <CopyButton text={PHONE} />
            </div>

            <div className="contact-info-item">
              <div className="contact-info-icon">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="2" y="4" width="20" height="16" rx="3" />
                  <path d="M2 7l10 7 10-7" />
                </svg>
              </div>
              <div className="contact-info-detail">
                <span className="contact-info-label">Email</span>
                <a className="contact-info-value" href={`mailto:${EMAIL}`}>{EMAIL}</a>
              </div>
              <CopyButton text={EMAIL} />
            </div>
          </div>

          <a className="contact-email-cta" href={`mailto:${EMAIL}`}>
            Send us an email
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="M4 10h12M11 5l5 5-5 5" />
            </svg>
          </a>
        </div>
      </section>
    </div>
  );
}
