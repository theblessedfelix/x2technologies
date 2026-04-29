import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ContactModal, ContactTrigger } from "../contact-modal";
import { SiteFooter } from "../site-footer";
import { SiteHeader } from "../site-header";
import { solutions } from "../solutions/data";

const principles = [
  {
    title: "Practical strategy",
    body: "We start with the business outcome, then shape the technology plan around real workflows, budgets, and constraints."
  },
  {
    title: "Secure foundations",
    body: "Cloud, infrastructure, procurement, and product decisions are guided by identity, access, resilience, and governance."
  },
  {
    title: "Partnership after launch",
    body: "Our work continues through support, documentation, training, and improvement so teams can keep moving with confidence."
  }
];

const stats = [
  { value: "25+", label: "organizations supported" },
  { value: "4", label: "core technology practices" }
];

export const metadata: Metadata = {
  title: "About | X2 Technologies",
  description:
    "Learn about X2 Technologies, a strategic IT partner for cloud, security, infrastructure, procurement, and digital product delivery."
};

export default function AboutPage() {
  return (
    <main id="top">
      <SiteHeader />

      <section className="about-page-hero">
        <div>
          <p className="page-eyebrow">About X2 Technologies</p>
          <h1>We help ambitious teams turn technology into operational advantage.</h1>
          <p>
            X2 Technologies partners with businesses that need dependable infrastructure, secure cloud tools, reliable
            support, and digital systems that make daily work easier.
          </p>
          <div className="page-actions">
            <ContactTrigger className="primary-button">Work with us</ContactTrigger>
            <Link className="text-link" href="/solutions">
              Explore solutions &gt;
            </Link>
          </div>
        </div>
      </section>

      <section className="about-story">
        <div className="about-story-copy">
          <p className="eyebrow">Who we are</p>
          <span className="eyebrow-line" />
          <h2>A hands-on technology partner for modern business operations.</h2>
          <p>
            We bring together Microsoft 365 expertise, managed IT operations, procurement support, cybersecurity
            thinking, and digital product development under one practical delivery model.
          </p>
          <p>
            That means clients can plan, implement, and improve their technology stack with a team that understands
            business continuity, user adoption, and long-term maintainability.
          </p>
        </div>
        <div className="about-story-visual">
          <Image src="/about-image.png" alt="Business meeting and team collaboration" width={400} height={400} />
        </div>
      </section>

      <section className="about-stats" aria-label="Company highlights">
        {stats.map((item) => (
          <article key={item.label}>
            <strong>{item.value}</strong>
            <span>{item.label}</span>
          </article>
        ))}
      </section>

      <section className="about-principles">
        <div className="section-kicker">
          <h2>How we think</h2>
          <span />
          <p>
            Our best work happens when technology choices are clear, secure, manageable, and connected to measurable
            business needs.
          </p>
        </div>
        <div className="principle-grid">
          {principles.map((item) => (
            <article key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-capabilities">
        <div className="about-capabilities-copy">
          <p className="page-eyebrow">What we deliver</p>
          <h2>Technology support across the full operating stack.</h2>
          <p>
            From the tools people use every day to the infrastructure and custom platforms behind them, X2 helps teams
            make stronger technology decisions and maintain them over time.
          </p>
        </div>
        <div className="capability-list">
          {solutions.map((solution) => (
            <Link href={`/solutions/${solution.slug}`} key={solution.slug}>
              <span>{solution.title}</span>
              <small>{solution.summary}</small>
            </Link>
          ))}
        </div>
      </section>

      <section className="page-cta">
        <h2>Let&apos;s build a clearer technology roadmap.</h2>
        <p>Tell us what your team is trying to improve, and we will help identify the right next step.</p>
        <ContactTrigger className="accent-button services-cta">Start a conversation</ContactTrigger>
      </section>

      <SiteFooter />
      <ContactModal />
    </main>
  );
}
