import Image from "next/image";

const navItems = ["Home", "Solutions", "Partners", "Clients", "Blog"];

const strengths = [
  {
    icon: "award",
    title: "Certified Expertise",
    body: "Our team of Microsoft and security specialists brings years of hands-on experience to every deployment."
  },
  {
    icon: "shield",
    title: "Exclusive Value-Added Services",
    body: "Beyond licensing, we provide staff training, security audits, and strategic IT roadmapping."
  },
  {
    icon: "clock",
    title: "24/7 Proactive Support",
    body: "Round-the-clock monitoring and rapid troubleshooting to ensure your business stays online."
  },
  {
    icon: "chart",
    title: "Optimized Pricing",
    body: "Leveraging our partner network to deliver enterprise-grade solutions at highly competitive rates."
  }
];

const clientLogos = Array.from({ length: 28 }, (_, index) => ({
  src: `/clients/client-${index + 1}.png`,
  alt: `Client logo ${index + 1}`
}));

const services = [
  {
    icon: "cloud",
    title: "Microsoft 365 Enterprise Services",
    body: "Expert-led provisioning, tenant migration, and security optimization for over 1,500 active cloud identities.",
    tone: "yellow"
  },
  {
    icon: "code",
    title: "Digital Product Development",
    body: "We architect scalable web and mobile applications tailored to solve complex business challenges and drive engagement.",
    tone: "green"
  },
  {
    icon: "monitor",
    title: "Managed IT Operations",
    body: "Proactive 24/7 support and infrastructure monitoring that ensures your business stays resilient and future-ready.",
    tone: "mint"
  },
  {
    icon: "package",
    title: "IT Procurement",
    body: "Gain direct access to enterprise-grade hardware and software through our global partner network, optimized for your budget.",
    tone: "green"
  }
];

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

function ServiceIcon({ icon }: { icon: string }) {
  if (icon === "cloud") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M7.5 18h9.2a4.3 4.3 0 0 0 .2-8.6 6.2 6.2 0 0 0-11.8 2.3A3.3 3.3 0 0 0 7.5 18z" />
        <path d="M9 13.5h6M12 10.5v6" />
      </svg>
    );
  }

  if (icon === "code") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M8.5 8L5 12l3.5 4M15.5 8L19 12l-3.5 4" />
        <path d="M13.5 6.5l-3 11" />
      </svg>
    );
  }

  if (icon === "monitor") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="4" y="5" width="16" height="11" rx="2" />
        <path d="M9 20h6M12 16v4" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 3.8l7 3.5v9.4l-7 3.5-7-3.5V7.3l7-3.5z" />
      <path d="M5.5 7.6L12 11l6.5-3.4M12 11v8.8" />
    </svg>
  );
}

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

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="X2 Technologies home">
          <Image src="/header-logo.png" alt="X2 Technologies" width={224} height={43} priority />
        </a>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a href={`#${item.toLowerCase()}`} key={item}>
              {item}
            </a>
          ))}
        </nav>
        <a className="header-cta" href="#contact">
          Contact us
        </a>
        <details className="mobile-menu">
          <summary aria-label="Open navigation menu">
            <span />
            <span />
            <span />
          </summary>
          <nav aria-label="Mobile navigation">
            {navItems.map((item) => (
              <a href={`#${item.toLowerCase()}`} key={item}>
                {item}
              </a>
            ))}
          </nav>
        </details>
      </header>

      <section className="hero" id="top">
        <div className="hero-content">
          <span className="hero-orbit" aria-hidden="true" />
          <h1>Modernizing Business Infrastructure through Strategic IT Partnerships</h1>
          <p>
            From Microsoft 365 cloud transitions to robust cybersecurity and custom app development, we empower Nigerian
            enterprises with scalable, future-ready technology.
          </p>
          <div className="hero-actions">
            <a href="#contact" className="primary-button">
              Contact us
            </a>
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

      <section className="about" id="solutions">
        <div className="about-copy">
          <p className="eyebrow">About us</p>
          <span className="eyebrow-line" />
          <h2>We solve business problems with technology</h2>
          <p>We are a dynamic IT agency driven by a passion for innovation and a commitment to excellence.</p>
          <p>
            With a team of highly skilled professionals, we specialize in providing a wide range of top-notch IT
            solutions to businesses of all sizes.
          </p>
          <a href="#contact" className="accent-button">
            Get Started
          </a>
        </div>
        <div className="about-visual">
          <Image src="/about-image.png" alt="Business meeting and team collaboration" width={400} height={400} />
        </div>
      </section>

      <section className="clients" id="clients" aria-labelledby="clients-title">
        <h2 id="clients-title">Empowering 25+ Across Different Industry</h2>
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

      <section className="services" id="partners">
        <div className="services-heading">
          <h2>Everything you need to move money faster.</h2>
          <p>
            From instant local transfers to global currency exchange, we&apos;ve removed the friction and the hidden
            fees from your banking experience.
          </p>
        </div>
        <div className="service-grid">
          {services.map((service) => (
            <article className="service-card" key={service.title}>
              <span className={`service-icon ${service.tone}`}>
                <ServiceIcon icon={service.icon} />
              </span>
              <div>
                <h3>{service.title}</h3>
                <p>{service.body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="partners" aria-labelledby="partners-title">
        <h2 id="partners-title">Our Global Partners</h2>
        <div className="logo-row partner-row">
          {partners.map((partner) => (
            <Image key={partner.alt} src={partner.src} alt={partner.alt} width={260} height={72} />
          ))}
        </div>
      </section>

      <footer className="footer" id="contact">
        <div className="footer-brand">
          <Image src="/footer-logo.png" alt="X2 Technologies" width={118} height={118} />
          <p>Connect with us:</p>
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
        <div className="footer-links">
          <h2>Case Studies</h2>
          <a href="#">Personal Banking</a>
          <a href="#">Business Account</a>
          <a href="#">International Transfer</a>
        </div>
        <div className="footer-links">
          <h2>Company</h2>
          <a href="#">About Us</a>
          <a href="#">Careers</a>
          <a href="#">Press Kit</a>
        </div>
        <div className="footer-links">
          <h2>Resources</h2>
          <a href="#">Help Center</a>
          <a href="#">Security &amp; Safety</a>
          <a href="#">Privacy Policy</a>
        </div>
        <form className="newsletter">
          <label htmlFor="email">Subscribe to our weekly finance tips.</label>
          <input id="email" name="email" type="email" placeholder="Email address" />
          <label className="terms">
            <input type="checkbox" />
            <span>I agree to the terms &amp; conditions</span>
          </label>
        </form>
        <a href="#top" className="back-to-top" aria-label="Back to top">
          <span>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 7l6 8H6l6-8z" />
            </svg>
          </span>
          Back to top
        </a>
      </footer>
    </main>
  );
}
