import Image from "next/image";
import Link from "next/link";
import { SolutionIcon } from "./components/solution-icon";
import { ContactModal, ContactTrigger } from "./contact-modal";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";
import { solutions } from "./solutions/data";

const strengths = [
  {
    icon: "award",
    title: "Microsoft-Led Expertise",
    body: "Certified specialists guide cloud, security, and collaboration rollouts from planning to adoption."
  },
  {
    icon: "shield",
    title: "Security-First Delivery",
    body: "Every engagement includes practical controls for identity, access, data protection, and resilience."
  },
  {
    icon: "clock",
    title: "Responsive IT Support",
    body: "We help teams stay productive with reliable escalation paths, monitoring, and hands-on troubleshooting."
  },
  {
    icon: "chart",
    title: "Partner-Backed Value",
    body: "Our global partner network helps clients procure the right tools, licenses, and infrastructure at scale."
  }
];

const clientLogos = Array.from({ length: 28 }, (_, index) => ({
  src: `/clients/client-${index + 1}.png`,
  alt: `Client logo ${index + 1}`
}));

const partners = [
  { src: "/partners/partner-1.png", alt: "Microsoft" },
  { src: "/partners/partner-2.png", alt: "Hewlett Packard Enterprise" },
  { src: "/partners/partner-3.png", alt: "Lenovo" },
  { src: "/partners/partner-4.png", alt: "Cisco" },
  { src: "/partners/partner-5.png", alt: "Fortinet" }
];

function StrengthIcon({ icon }: { icon: string }) {
  if (icon === "shield") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 3l7 3v5.2c0 4.5-2.8 8.1-7 9.8-4.2-1.7-7-5.3-7-9.8V6l7-3z" />
        <path d="M8.7 12.2l2.1 2.1 4.7-4.8" />
      </svg>
    );
  }

  if (icon === "clock") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="8" />
        <path d="M12 7.5v5l3.3 2" />
      </svg>
    );
  }

  if (icon === "chart") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 18V6M10 18v-7M15 18V9M20 18V4" />
        <path d="M4 18h17" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 4l2.2 4.4 4.8.7-3.5 3.4.8 4.8L12 15l-4.3 2.3.8-4.8L5 9.1l4.8-.7L12 4z" />
      <path d="M8.5 20h7" />
    </svg>
  );
}

export default function Home() {
  return (
    <main>
      <SiteHeader />

      <section className="hero" id="top">
        <div className="hero-content">
          <span className="hero-orbit" aria-hidden="true" />
          <h1>
            Modernizing Business Infrastructure through <span className="keep-together">Strategic IT Partnerships</span>
          </h1>
          <p>
            X2 Technologies helps Nigerian businesses modernize cloud, security, infrastructure, and digital products
            with practical solutions that scale with their operations.
          </p>
          <div className="hero-actions">
            <ContactTrigger className="primary-button">
              Contact us
            </ContactTrigger>
            <a href="#solutions" className="text-link">
              Learn more &gt;
            </a>
          </div>
        </div>
        <div className="hero-visual">
          <Image src="/hero-image.png" alt="Smiling professional speaking on a phone" width={1224} height={1224} priority />
        </div>
      </section>

      <section className="strengths" aria-labelledby="strengths-title">
        <div className="section-kicker">
          <h2 id="strengths-title">What Sets Us Apart</h2>
          <span />
          <p>
            We combine implementation discipline, responsive support, and trusted vendor relationships to help teams
            make better technology decisions.
          </p>
        </div>
        <div className="strength-grid">
          {strengths.map((item) => (
            <article className="strength-item" key={item.title}>
              <span className="strength-icon" aria-hidden="true">
                <StrengthIcon icon={item.icon} />
              </span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="about" id="about">
        <div className="about-copy">
          <p className="eyebrow">About us</p>
          <span className="eyebrow-line" />
          <h2>We solve business problems with technology</h2>
          <p>
            We are a technology partner for organizations that need dependable infrastructure, stronger security, and
            digital tools that make daily work easier.
          </p>
          <p>
            Our team combines cloud implementation, managed IT operations, procurement, and software development to
            deliver solutions that fit the way each business runs.
          </p>
          <ContactTrigger className="accent-button">
            Get Started
          </ContactTrigger>
        </div>
        <div className="about-visual">
          <Image src="/about-image.png" alt="Business meeting and team collaboration" width={400} height={400} />
        </div>
      </section>

      <section className="clients" id="clients" aria-labelledby="clients-title">
        <h2 id="clients-title">Trusted by 25+ Organizations Across Different Industries</h2>
        <div className="client-marquee" aria-label="Featured clients">
          <div className="client-track">
            {clientLogos.map((client) => (
              <Image key={client.alt} src={client.src} alt={client.alt} width={230} height={90} />
            ))}
            {clientLogos.map((client) => (
              <Image key={`${client.alt}-duplicate`} src={client.src} alt="" width={230} height={90} aria-hidden="true" />
            ))}
          </div>
        </div>
      </section>

      <section className="services" id="solutions">
        <div className="services-layout">
          <div className="services-heading">
            <p className="eyebrow">Solutions</p>
            <span className="eyebrow-line" />
            <h2>Technology services built for modern business operations.</h2>
            <p>
              From cloud productivity and secure infrastructure to custom digital products, we help teams choose,
              implement, and manage the right technology for the work ahead.
            </p>
            <ContactTrigger className="accent-button services-cta">
              Discuss your needs
            </ContactTrigger>
          </div>
          <div className="service-grid">
            {solutions.map((service) => (
              <Link className="service-card" href={`/solutions/${service.slug}`} key={service.title}>
                <span className={`service-icon ${service.tone}`}>
                  <SolutionIcon icon={service.icon} />
                </span>
                <div>
                  <h3>{service.title}</h3>
                  <p>{service.summary}</p>
                  <span className="card-link">Read more</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="partners" id="partners" aria-labelledby="partners-title">
        <h2 id="partners-title">Our Global Partners</h2>
        <div className="logo-row partner-row">
          {partners.map((partner) => (
            <Image key={partner.alt} src={partner.src} alt={partner.alt} width={260} height={72} />
          ))}
        </div>
      </section>

      <SiteFooter />
      <ContactModal />
    </main>
  );
}
