import Link from "next/link";
import PageHero from "./page-hero";
import Icon, { type IconName } from "./ui-icon";
import SectionHeading, { CtaBanner } from "./section-heading";

type SapSolution = "business-one" | "s4-hana";

const content: Record<
  SapSolution,
  {
    eyebrow: string;
    title: string;
    description: string;
    imageSrc?: string;
    imagePosition?: string;
    imageAlt: string;
    captionTitle: string;
    captionText: string;
    captionIcon: IconName;
    benefits: { icon: IconName; title: string; description: string }[];
    fitTitle: string;
    fitDescription: string;
  }
> = {
  "business-one": {
    eyebrow: "SAP BUSINESS ONE",
    title: "One connected view of your business.",
    description:
      "SAP Business One is a comprehensive, integrated ERP solution designed to streamline operations, improve decision-making, and support growth for small and midsize businesses.",
    imageSrc: "/images/sapBusinessOneHero.png",
    imagePosition: "left top",
    imageAlt:
      "SAP Business One dashboard showing sales, purchasing, and analytics",
    captionTitle: "One view of your business",
    captionText: "Connected tools for growing teams",
    captionIcon: "layers",
    benefits: [
      {
        icon: "layers",
        title: "Streamlined operations",
        description:
          "Connect finance, inventory, purchasing, sales, and operations to reduce manual work and give teams more time to focus on customers and growth.",
      },
      {
        icon: "chart",
        title: "Real-time business insight",
        description:
          "See what is happening across your business with integrated reporting and dashboards that support faster, better-informed decisions.",
      },
      {
        icon: "arrow",
        title: "Room to grow",
        description:
          "Adapt processes and expand capabilities as your business evolves, with a platform designed to support increasing operational complexity.",
      },
      {
        icon: "wallet",
        title: "Cost and cash-flow visibility",
        description:
          "Improve control over purchasing, inventory, and financial processes to make costs clearer and manage cash flow with confidence.",
      },
      {
        icon: "code",
        title: "Connected applications",
        description:
          "Integrate SAP Business One with the tools and systems your teams already rely on, extending its capabilities to fit your needs.",
      },
    ],
    fitTitle: "The complete ERP solution for growing businesses.",
    fitDescription:
      "Whether you’re managing inventory, finances, sales, or production, SAP Business One brings essential business functions together in one integrated system.",
  },
  "s4-hana": {
    eyebrow: "SAP S/4HANA PUBLIC CLOUD",
    title: "Modern ERP for complex operations.",
    description:
      "SAP S/4HANA is an intelligent, next-generation ERP suite that helps enterprises and fast-growing businesses connect operations, gain real-time insight, and move digital transformation forward.",
    imageSrc: "/images/sapS4hanaHero.png",
    imagePosition: "left top",
    imageAlt:
      "SAP S/4HANA dashboard with finance and customer operations tiles",
    captionTitle: "Built for complex operations",
    captionText: "Real-time insight across your enterprise",
    captionIcon: "globe",
    benefits: [
      {
        icon: "check",
        title: "Proven business practices",
        description:
          "Start from established business processes and industry-informed practices, then shape them around your organization’s priorities.",
      },
      {
        icon: "arrow",
        title: "Faster time to value",
        description:
          "A guided implementation approach and intuitive, role-based experience help teams get moving with clarity.",
      },
      {
        icon: "layers",
        title: "Managed cloud updates",
        description:
          "SAP manages ongoing technical updates, helping your organization stay current without carrying the full operational burden.",
      },
      {
        icon: "sparkle",
        title: "Continuous innovation",
        description:
          "Build on modern ERP capabilities, including embedded analytics and AI-powered features, as they become relevant to your business.",
      },
      {
        icon: "shield",
        title: "Security and resilience",
        description:
          "Rely on cloud operations designed to support system maintenance, data protection, availability, and business continuity.",
      },
      {
        icon: "code",
        title: "Open and extensible",
        description:
          "Use APIs and integration tools to connect SAP S/4HANA with partners, applications, and the wider business landscape.",
      },
    ],
    fitTitle: "An intelligent ERP for the digital age.",
    fitDescription:
      "Bring finance, supply chain, manufacturing, and customer operations into a connected foundation designed for real-time decisions and evolving business needs.",
  },
};

const deliverySteps = [
  {
    title: "Understand",
    description: "Explore your processes, goals, and current systems.",
  },
  {
    title: "Plan",
    description:
      "Agree priorities, scope, integrations, and a practical roadmap.",
  },
  {
    title: "Implement",
    description:
      "Configure, migrate, validate, and prepare your teams for change.",
  },
  {
    title: "Support",
    description:
      "Stay connected after go-live to refine and improve over time.",
  },
];

export default function SapContent({ solution }: { solution: SapSolution }) {
  const details = content[solution];
  return (
    <main>
      <PageHero
        eyebrow={details.eyebrow}
        title={details.title}
        description={details.description}
        imageSrc={details.imageSrc}
        imagePosition={details.imagePosition}
        imageAlt={details.imageAlt}
        captionTitle={details.captionTitle}
        captionText={details.captionText}
        captionIcon={details.captionIcon}
      >
        <Link className="button button-primary" href="/booking">
          Discuss your ERP project <Icon name="arrow" size={17} />
        </Link>
      </PageHero>

      <section className="section sap-intro-section">
        <div className="container sap-intro-layout">
          <div>
            <div className="eyebrow">
              <span />A BETTER WAY TO WORK
            </div>
            <h2>{details.fitTitle}</h2>
          </div>
          <div>
            <p>{details.fitDescription}</p>
            <p>
              Syneris works with you to plan implementation, connect relevant
              systems, and support your team through the change.
            </p>
          </div>
        </div>
      </section>

      <section className="section features-section">
        <div className="container">
          <SectionHeading
            eyebrow="BUSINESS BENEFITS"
            title="Make your systems work harder for you."
            description="A connected ERP can help teams spend less time chasing information and more time acting on it."
          />
          <div className="feature-grid">
            {details.benefits.map((benefit, index) => (
              <article className="feature-card" key={benefit.title}>
                <span className="feature-number">0{index + 1}</span>
                <span className="icon-tile">
                  <Icon name={benefit.icon} size={22} />
                </span>
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section delivery-section">
        <div className="container">
          <SectionHeading
            eyebrow="HOW WE PARTNER"
            title="From first conversation to ongoing improvement."
          />
          <div className="delivery-grid">
            {deliverySteps.map((step, index) => (
              <article className="delivery-step" key={step.title}>
                <span className="delivery-step-number">0{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CtaBanner
        title="Let’s find the ERP approach that fits."
        description="Tell us about your operations and goals. We’ll help you explore the right solution for your business."
        href="/booking"
        linkText="Book a free consultation"
      />
    </main>
  );
}
