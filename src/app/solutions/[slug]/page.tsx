import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SolutionIcon } from "../../components/solution-icon";
import { ContactModal, ContactTrigger } from "../../contact-modal";
import { SiteFooter } from "../../site-footer";
import { SiteHeader } from "../../site-header";
import { getSolution, solutions } from "../data";

type SolutionPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return solutions.map((solution) => ({
    slug: solution.slug
  }));
}

export async function generateMetadata({ params }: SolutionPageProps): Promise<Metadata> {
  const { slug } = await params;
  const solution = getSolution(slug);

  if (!solution) {
    return {
      title: "Solution | X2 Technologies"
    };
  }

  return {
    title: `${solution.title} | X2 Technologies`,
    description: solution.summary
  };
}

export default async function SolutionDetailPage({ params }: SolutionPageProps) {
  const { slug } = await params;
  const solution = getSolution(slug);

  if (!solution) {
    notFound();
  }

  const relatedSolutions = solutions.filter((item) => item.slug !== solution.slug).slice(0, 3);

  return (
    <main id="top">
      <SiteHeader />

      <section className="solution-detail-hero">
        <Link className="breadcrumb" href="/solutions">
          Solutions
        </Link>
        <div className="solution-detail-hero-grid">
          <div>
            <span className={`service-icon ${solution.tone}`}>
              <SolutionIcon icon={solution.icon} />
            </span>
            <h1>{solution.title}</h1>
            <p>{solution.summary}</p>
            <ContactTrigger className="primary-button">Discuss this solution</ContactTrigger>
          </div>
          <aside>
            <h2>Best fit for</h2>
            <p>{solution.fitFor}</p>
          </aside>
        </div>
      </section>

      <section className="solution-detail-content">
        <article className="solution-narrative">
          <p className="page-eyebrow">Overview</p>
          <h2>What this solution covers</h2>
          <p>{solution.overview}</p>

          <div className="solution-list-block">
            <h3>Core focus areas</h3>
            <ul>
              {solution.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="solution-list-block">
            <h3>Expected outcomes</h3>
            <ul>
              {solution.outcomes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </article>

        <aside className="solution-deliverables">
          <h2>Typical deliverables</h2>
          {solution.deliverables.map((item, index) => (
            <div key={item}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <p>{item}</p>
            </div>
          ))}
        </aside>
      </section>

      <section className="related-solutions">
        <div className="section-kicker">
          <h2>Explore more solutions</h2>
          <span />
        </div>
        <div className="related-grid">
          {relatedSolutions.map((item) => (
            <Link href={`/solutions/${item.slug}`} key={item.slug}>
              <span className={`service-icon ${item.tone}`}>
                <SolutionIcon icon={item.icon} />
              </span>
              <h3>{item.title}</h3>
              <p>{item.summary}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="page-cta">
        <h2>Ready to talk through {solution.title.toLowerCase()}?</h2>
        <p>Share your current state and we will help you identify the next practical step.</p>
        <ContactTrigger className="accent-button services-cta">Start a conversation</ContactTrigger>
      </section>

      <SiteFooter />
      <ContactModal />
    </main>
  );
}
