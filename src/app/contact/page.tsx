import type { Metadata } from "next";
import { ContactForm } from "../contact-form";
import { ContactModal } from "../contact-modal";
import { SiteFooter } from "../site-footer";
import { SiteHeader } from "../site-header";

const contactPoints = [
  "Microsoft 365 tenant setup, migration, and security",
  "Managed IT support and infrastructure operations",
  "Digital product development for internal and customer-facing workflows",
  "IT procurement, licensing, hardware, and partner-backed advisory"
];

export const metadata: Metadata = {
  title: "Contact | X2 Technologies",
  description:
    "Contact X2 Technologies for Microsoft 365, managed IT, digital product development, and IT procurement support."
};

export default function ContactPage() {
  return (
    <main id="top">
      <SiteHeader />

      <section className="contact-page">
        <div className="contact-page-copy">
          <p className="page-eyebrow">Contact us</p>
          <h1>Tell us what you need to modernize.</h1>
          <p>
            Share a few details about your business need, and we will prepare an email draft addressed to X2
            Technologies so you can send it from your preferred mail app.
          </p>
          <div className="contact-points">
            {contactPoints.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>

        <div className="contact-page-card">
          <ContactForm className="contact-form contact-page-form" />
        </div>
      </section>

      <SiteFooter />
      <ContactModal />
    </main>
  );
}
