export type Solution = {
  slug: string;
  icon: "cloud" | "code" | "monitor" | "package";
  tone: "yellow" | "green" | "mint";
  title: string;
  summary: string;
  overview: string;
  highlights: string[];
  deliverables: string[];
  outcomes: string[];
  fitFor: string;
};

export const solutions: Solution[] = [
  {
    slug: "microsoft-365-enterprise-services",
    icon: "cloud",
    tone: "yellow",
    title: "Microsoft 365 Enterprise Services",
    summary: "Tenant setup, migration, licensing, identity governance, and secure collaboration for growing organizations.",
    overview:
      "We help organizations move confidently into Microsoft 365 with the right licensing, security posture, migration plan, and adoption support. The goal is not only to activate tools, but to make collaboration simpler, safer, and easier to manage.",
    highlights: [
      "Microsoft 365 tenant setup and configuration",
      "Email, file, and identity migration planning",
      "Security baseline, access control, and policy hardening",
      "Teams, SharePoint, OneDrive, and Exchange enablement"
    ],
    deliverables: [
      "Readiness assessment and migration roadmap",
      "Configured Microsoft 365 environment",
      "User onboarding and administrator handover",
      "Post-migration support and optimization"
    ],
    outcomes: [
      "Cleaner collaboration across departments",
      "Reduced identity and access risk",
      "Better license utilization",
      "A platform ready for future growth"
    ],
    fitFor:
      "Organizations adopting Microsoft 365 for the first time, consolidating tenants, improving cloud security, or cleaning up existing collaboration workflows."
  },
  {
    slug: "digital-product-development",
    icon: "code",
    tone: "green",
    title: "Digital Product Development",
    summary: "Custom web and mobile platforms designed around real workflows, measurable outcomes, and long-term maintainability.",
    overview:
      "We design and build practical digital products that solve operational problems, reduce manual work, and create better customer or staff experiences. Each build is shaped around the business workflow it needs to support.",
    highlights: [
      "Web application and mobile product development",
      "Workflow mapping and product discovery",
      "API integrations and operational dashboards",
      "Scalable architecture and maintainable codebases"
    ],
    deliverables: [
      "Product requirements and user-flow documentation",
      "Responsive web or mobile experience",
      "Admin tools, dashboards, or integration layers",
      "Launch support and iteration roadmap"
    ],
    outcomes: [
      "Reduced manual processes",
      "Clearer customer or staff journeys",
      "Systems that can evolve with the business",
      "Better visibility into operational data"
    ],
    fitFor:
      "Teams that need custom internal systems, customer portals, service platforms, workflow tools, dashboards, or mobile-first business products."
  },
  {
    slug: "managed-it-operations",
    icon: "monitor",
    tone: "mint",
    title: "Managed IT Operations",
    summary: "Infrastructure monitoring, endpoint support, incident response, and operational guidance for business continuity.",
    overview:
      "We support business continuity by helping teams keep devices, networks, cloud environments, and everyday IT workflows stable. Our managed support model gives clients a dependable escalation path when technology gets in the way of work.",
    highlights: [
      "Endpoint and infrastructure monitoring",
      "Helpdesk support and incident escalation",
      "Patch, access, and device management guidance",
      "Operational reporting and improvement planning"
    ],
    deliverables: [
      "Support scope and escalation process",
      "Monitoring and response framework",
      "Issue logs and improvement recommendations",
      "Periodic IT health reviews"
    ],
    outcomes: [
      "Less disruption from recurring IT issues",
      "Faster resolution for support requests",
      "Clearer ownership of technology operations",
      "More resilient day-to-day systems"
    ],
    fitFor:
      "Organizations that need responsive IT support, more reliable infrastructure, better operational discipline, or a partner to support internal teams."
  },
  {
    slug: "it-procurement",
    icon: "package",
    tone: "green",
    title: "IT Procurement",
    summary: "Access enterprise hardware, software, licensing, and advisory support through trusted technology partners.",
    overview:
      "We help organizations procure the right technology without guesswork. From hardware and software to licensing and vendor coordination, X2 aligns procurement decisions with budget, compatibility, and long-term support needs.",
    highlights: [
      "Hardware and software sourcing",
      "Licensing advisory and vendor coordination",
      "Partner-backed procurement planning",
      "Budget-aware technology recommendations"
    ],
    deliverables: [
      "Procurement needs assessment",
      "Shortlisted vendor or product options",
      "Licensing and compatibility guidance",
      "Delivery coordination and implementation support"
    ],
    outcomes: [
      "Better purchasing decisions",
      "Reduced vendor and compatibility risk",
      "Improved technology value for budget",
      "Procurement aligned with operational goals"
    ],
    fitFor:
      "Companies buying business hardware, productivity tools, networking equipment, security solutions, licenses, or partner-supported IT infrastructure."
  }
];

export function getSolution(slug: string) {
  return solutions.find((solution) => solution.slug === slug);
}
