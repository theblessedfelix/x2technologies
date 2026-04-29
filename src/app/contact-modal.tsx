"use client";

import { ReactNode, useEffect, useState } from "react";
import { ContactForm } from "./contact-form";

type ContactTriggerProps = {
  children: ReactNode;
  className?: string;
};

export function ContactTrigger({ children, className }: ContactTriggerProps) {
  function handleClick() {
    if (window.matchMedia("(max-width: 980px)").matches) {
      window.location.href = "/contact";
      return;
    }

    window.dispatchEvent(new Event("open-contact-modal"));
  }

  return (
    <button
      className={className}
      type="button"
      onClick={handleClick}
    >
      {children}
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

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  if (!isOpen) {
    return null;
  }

  return (
    <div className="contact-modal" role="presentation" onMouseDown={() => setIsOpen(false)}>
      <section
        aria-labelledby="contact-modal-title"
        aria-modal="true"
        className="contact-dialog"
        role="dialog"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="contact-dialog-copy">
          <p className="modal-eyebrow">Start a conversation</p>
          <h2 id="contact-modal-title">Tell us what you need to modernize.</h2>
          <p>
            Share a few details and we will prepare an email draft to X2 Technologies with your request.
          </p>
          <div className="modal-benefits">
            <span>Microsoft 365</span>
            <span>Cybersecurity</span>
            <span>IT Support</span>
            <span>Product Development</span>
          </div>
        </div>

        <ContactForm onClose={() => setIsOpen(false)} showCloseButton />
      </section>
    </div>
  );
}
