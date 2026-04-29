"use client";

import { FormEvent } from "react";
import { solutions } from "./solutions/data";

const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "contact@x2technologies.com";

type ContactFormProps = {
  className?: string;
  onClose?: () => void;
  showCloseButton?: boolean;
};

export function ContactForm({ className = "contact-form", onClose, showCloseButton = false }: ContactFormProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") || "");
    const email = String(formData.get("email") || "");
    const company = String(formData.get("company") || "");
    const service = String(formData.get("service") || "");
    const message = String(formData.get("message") || "");

    const subject = encodeURIComponent(`Website enquiry from ${name || "a prospective client"}`);
    const body = encodeURIComponent(
      [
        `Name: ${name}`,
        `Email: ${email}`,
        `Company: ${company || "Not provided"}`,
        `Service interest: ${service || "Not selected"}`,
        "",
        "Message:",
        message
      ].join("\n")
    );

    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
  }

  return (
    <form className={className} onSubmit={handleSubmit}>
      {showCloseButton && (
        <button className="modal-close" type="button" aria-label="Close contact form" onClick={onClose}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M7 7l10 10M17 7L7 17" />
          </svg>
        </button>
      )}

      <label>
        Full name
        <input name="name" required type="text" placeholder="Your name" />
      </label>
      <label>
        Email address
        <input name="email" required type="email" placeholder="you@company.com" />
      </label>
      <label>
        Company
        <input name="company" type="text" placeholder="Company name" />
      </label>
      <label>
        What can we help with?
        <select name="service" defaultValue="">
          <option value="" disabled>
            Select a service
          </option>
          {solutions.map((solution) => (
            <option key={solution.slug}>{solution.title}</option>
          ))}
          <option>General consultation</option>
        </select>
      </label>
      <label>
        Message
        <textarea name="message" required placeholder="Briefly describe your business need" rows={5} />
      </label>
      <button className="modal-submit" type="submit">
        Prepare email
      </button>
    </form>
  );
}
