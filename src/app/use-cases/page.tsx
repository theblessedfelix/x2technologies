import Link from "next/link";
import type { Metadata } from "next";
import { ContactModal, ContactTrigger } from "../contact-modal";
import { SiteFooter } from "../site-footer";
import { SiteHeader } from "../site-header";

const useCases = [
  {
    industry: "Financial services",
    title: "Secure Microsoft 365 migration for a regulated team",
    challenge:
      "A finance team needs to move email, files, and collaboration into Microsoft 365 without weakening access control or disrupting daily operations.",
    approach:
      "X2 would assess the current tenant or email environment, design the migration plan, configure security baselines, and support users through adoption.",
    outcomes: [
      "Cleaner collaboration across email, Teams, SharePoint, and OneDrive",
      "Stronger identity, access, and data protection controls",
      "Less downtime during migration and onboarding"
    ]
  },
  {
    industry: "Professional services",
    title: "Managed IT support for a growing multi-location business",
    challenge:
      "A growing company has recurring device, network, and user-support issues but no consistent escalation process or IT health visibility.",
    approach:
      "X2 would define the support workflow, monitor key infrastructure, document recurring issues, and provide practical improvement recommendations.",
    outcomes: [
      "Faster response to user-impacting IT issues",
      "Clearer ownership of support requests and escalations",
      "More stable day-to-day business operations"
    ]
  },
  {
    industry: "Operations and distribution",
    title: "Custom workflow platform for manual internal processes",
    challenge:
      "A team relies on spreadsheets, chat messages, and manual approvals to manage requests, reports, or customer-facing workflows.",
    approach:
      "X2 would map the workflow, design the user journeys, build a responsive web platform, and connect reporting or approval flows where needed.",
    outcomes: [
      "Reduced manual follow-up and duplicated data entry",
      "Better visibility into work status and operational bottlenecks",
      "A maintainable platform that can evolve with the business"
    ]
  },
  {
    industry: "Enterprise procurement",
    title: "Technology procurement aligned with budget and compatibility",
    challenge:
      "An organization needs hardware, licenses, networking equipment, or security tools but wants stronger guidance before committing budget.",
    approach:
      "X2 would clarify the requirements, shortlist suitable options, coordinate partner-backed procurement, and support deployment planning.",
    outcomes: [
      "Better fit between business needs and purchased technology",
      "Reduced vendor, licensing, and compatibility risk",
      "Procurement decisions connected to long-term support"
    ]
  }
];

export const metadata: Metadata = {
  title: "Use Cases | X2 Technologies",
  description:
    "Explore representative X2 Technologies use cases for cloud migration, managed IT support, digital products, and IT procurement."
};

export default function UseCasesPage() {
  return (
    <main id="top">
      <SiteHeader />

      <section className="use-cases-hero">
        <p className="page-eyebrow">Use cases</p>
        <h1>Practical technology scenarios X2 can help solve.</h1>
        <p>
          These representative examples show how X2 Technologies approaches common business technology needs across
          cloud, support, product development, and procurement.
        </p>
        <div className="page-actions">
          <ContactTrigger className="primary-button">Discuss your scenario</ContactTrigger>
          <Link className="text-link" href="/solutions">
            View solutions &gt;
          </Link>
        </div>
      </section>

      <section className="use-case-grid" aria-label="Representative use cases">
        {useCases.map((item) => (
          <article className="use-case-card" key={item.title}>
            <p>{item.industry}</p>
            <h2>{item.title}</h2>
            <div>
              <h3>Business need</h3>
              <p>{item.challenge}</p>
            </div>
            <div>
              <h3>How X2 helps</h3>
              <p>{item.approach}</p>
            </div>
            <ul>
              {item.outcomes.map((outcome) => (
                <li key={outcome}>{outcome}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <section className="page-cta">
        <h2>Have a similar business need?</h2>
        <p>Tell us what you are trying to improve, and we will help shape a practical next step.</p>
        <ContactTrigger className="accent-button services-cta">Start a conversation</ContactTrigger>
      </section>

      <SiteFooter />
      <ContactModal />
    </main>
  );
}
