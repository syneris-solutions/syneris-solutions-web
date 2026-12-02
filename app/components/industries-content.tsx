import Link from "next/link";
import PageHero from "./page-hero";
import Icon from "./ui-icon";
import SectionHeading, { CtaBanner } from "./section-heading";

const industryDetails = [
  {
    icon: "building" as const,
    number: "01",
    title: "Manufacturing",
    summary: "More control from planning through production.",
    description:
      "Support for both process and discrete manufacturing, with ERP capabilities for bills of materials, product costing, production routing, batch tracking, expiry management, and resource capacity.",
    tags: ["Production planning", "Costing & BOM", "Batch & expiry tracking"],
  },
  {
    icon: "layers" as const,
    number: "02",
    title: "Trading & distribution",
    summary: "A clearer view of stock, sales, and fulfilment.",
    description:
      "Connect the moving parts of retail, wholesale, B2B, and drop-shipping operations. Support multi-branch and cost-centre management, point of sale, e-commerce integration, and mobile tools for field sales.",
    tags: ["Inventory visibility", "Omnichannel sales", "Branch operations"],
  },
  {
    icon: "people" as const,
    number: "03",
    title: "Professional services",
    summary: "Keep projects, resources, and financials aligned.",
    description:
      "Get better visibility into project budgets, expenses, profitability, and documents, with connected systems that can adapt as your service business grows.",
    tags: ["Project budgeting", "Expense tracking", "Profitability analysis"],
  },
  {
    icon: "shield" as const,
    number: "04",
    title: "Life sciences",
    summary: "Support the traceability your products demand.",
    description:
      "Address operational requirements across pharmaceuticals, biotechnology, medical devices, and diagnostics with batch and serial tracking, expiry and manufacture dates, and warranty management.",
    tags: ["Batch traceability", "Expiry management", "Serial & warranty tracking"],
  },
];

export default function IndustriesContent() {
  return (
    <main>
      <PageHero
        eyebrow="INDUSTRIES WE SUPPORT"
        title="Technology shaped around the way your industry works."
        description="ERP and software solutions tailored to your operational needs help unlock growth, improve efficiency, and make space for innovation."
        imageSrc="/images/industriesHero.jpg"
        imageAlt="Modern commercial buildings representing connected industries"
        captionTitle="Made for your industry"
        captionText="Technology that fits the way you work"
        captionIcon="building"
      >
        <Link className="button button-primary" href="/booking">Explore your opportunities <Icon name="arrow" size={17} /></Link>
      </PageHero>

      <section className="section industries-detail-section">
        <div className="container">
          <SectionHeading
            eyebrow="INDUSTRY EXPERIENCE"
            title="Your work has its own moving parts."
            description="We take the time to understand the detail behind your operations—then help align the right systems, processes, and integrations."
          />
          <div className="industry-detail-grid">
            {industryDetails.map((industry) => (
              <article className="industry-detail-card" key={industry.title}>
                <div className="industry-card-top">
                  <span className="icon-tile"><Icon name={industry.icon} size={22} /></span>
                  <span className="feature-number">{industry.number}</span>
                </div>
                <h3>{industry.title}</h3>
                <h4>{industry.summary}</h4>
                <p>{industry.description}</p>
                <div className="industry-tags">{industry.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section industry-approach-section">
        <div className="container industry-approach">
          <div className="industry-approach-icon"><Icon name="layers" size={27} /></div>
          <div>
            <div className="eyebrow"><span />A FIT-FOR-PURPOSE APPROACH</div>
            <h2>Start with your business, not a software checklist.</h2>
            <p>Every implementation begins with understanding your workflows and goals. From there, we help identify where SAP ERP and connected software can make a meaningful difference.</p>
          </div>
          <Link className="button button-outline" href="/contact-us">Talk about your industry <Icon name="arrow" size={16} /></Link>
        </div>
      </section>
      <CtaBanner title="Ready to make your systems fit your business?" description="Let’s talk about your workflows, challenges, and what better could look like." href="/booking" linkText="Book a free consultation" />
    </main>
  );
}
