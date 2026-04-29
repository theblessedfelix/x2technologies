import Link from "next/link";
import type { Metadata } from "next";
import { SolutionIcon } from "../components/solution-icon";
import { ContactModal, ContactTrigger } from "../contact-modal";
import { SiteFooter } from "../site-footer";
import { SiteHeader } from "../site-header";
import { solutions } from "./data";

export const metadata: Metadata = {
  title: "Solutions | X2 Technologies",
  description: "Explore X2 Technologies services for Microsoft 365, digital products, managed IT, and procurement."
};

export default function SolutionsPage() {
  return (
    <main id="top">
      <SiteHeader />

      <section className="solution-page-hero">
        <div>
          <p className="page-eyebrow">Solutions</p>
          <h1>Technology services for companies ready to work smarter.</h1>
          <p>
            X2 Technologies helps organizations plan, deploy, support, and improve the tools that keep modern teams
            productive and secure.
          </p>
          <div className="page-actions">
            <ContactTrigger className="primary-button">Talk to us</ContactTrigger>
            <Link className="text-link" href="/#clients">
              View clients &gt;
            </Link>
          </div>
        </div>
      </section>

      <section className="solution-directory" aria-label="Solution directory">
        {solutions.map((solution) => (
          <Link className="solution-directory-card" href={`/solutions/${solution.slug}`} key={solution.slug}>
            <span className={`service-icon ${solution.tone}`}>
              <SolutionIcon icon={solution.icon} />
            </span>
            <h2>{solution.title}</h2>
            <p>{solution.summary}</p>
            <ul>
              {solution.highlights.slice(0, 3).map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
            <span className="card-link">Read solution details</span>
          </Link>
        ))}
      </section>

      <section className="solution-process">
        <div className="section-kicker">
          <h2>How we work</h2>
          <span />
        </div>
        <div className="process-grid">
          <article>
            <span>01</span>
            <h3>Understand the operation</h3>
            <p>We map your current workflows, tools, risk points, team needs, and business constraints.</p>
          </article>
          <article>
            <span>02</span>
            <h3>Design the right approach</h3>
            <p>We shape a practical roadmap across technology, procurement, security, migration, and support.</p>
          </article>
          <article>
            <span>03</span>
            <h3>Deploy and support</h3>
            <p>We help implement, hand over, train, monitor, and improve the solution after launch.</p>
          </article>
        </div>
      </section>

      <section className="page-cta">
        <h2>Need help choosing the right solution?</h2>
        <p>Tell us what you want to improve, and we will help shape the next technology move.</p>
        <ContactTrigger className="accent-button services-cta">Start a conversation</ContactTrigger>
      </section>

      <SiteFooter />
      <ContactModal />
    </main>
  );
}
