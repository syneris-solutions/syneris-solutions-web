import Link from "next/link";
import PageHero from "./page-hero";
import Icon from "./ui-icon";
import SectionHeading, { CtaBanner } from "./section-heading";

const values = [
  {
    icon: "sparkle" as const,
    title: "Innovation",
    description: "We keep learning, exploring, and improving to bring useful, forward-looking technology to our clients.",
  },
  {
    icon: "people" as const,
    title: "Customer-centred",
    description: "We listen first and shape our work around the unique goals and challenges of each business.",
  },
  {
    icon: "shield" as const,
    title: "Integrity",
    description: "We believe strong partnerships are built on honesty, accountability, and clear communication.",
  },
  {
    icon: "layers" as const,
    title: "Collaboration",
    description: "We work alongside clients and partners, bringing different perspectives together to deliver shared success.",
  },
];

export default function AboutContent() {
  return (
    <main>
      <PageHero
        eyebrow="ABOUT SYNERIS"
        title="A thoughtful technology partner for ambitious businesses."
        description="Syneris Solutions is an IT consultancy and technology solutions provider. We help organizations make strategic decisions, improve processes, and get more from their technology."
        imageSrc="/images/aboutUsHero.jpg"
        imageAlt="Business professionals connecting strategy and technology in a city"
        captionTitle="Partners in progress"
        captionText="Practical technology. People-first service."
        captionIcon="people"
      >
        <Link className="button button-primary" href="/booking">Start a conversation <Icon name="arrow" size={17} /></Link>
      </PageHero>

      <section className="section">
        <div className="container story-layout">
          <div className="story-heading">
            <div className="eyebrow"><span />WHO WE ARE</div>
            <h2>Technology is only powerful when it works for people.</h2>
          </div>
          <div className="story-copy">
            <p>
              We bring together business understanding and technical expertise to help organizations
              navigate change. From ERP implementation and support to software development and
              integration, our focus is on practical solutions that make work simpler and decisions clearer.
            </p>
            <p>
              We partner with leading software vendors and work closely with our clients to choose
              technology that fits their needs today—and can grow with them tomorrow.
            </p>
            <div className="story-note"><Icon name="check" size={18} /><span>Clear advice, careful implementation, and support that stays connected to your goals.</span></div>
          </div>
        </div>
      </section>

      <section className="section purpose-section">
        <div className="container purpose-grid">
          <article className="purpose-card purpose-card-vision">
            <span className="purpose-icon"><Icon name="globe" size={24} /></span>
            <span className="eyebrow eyebrow-on-dark">OUR VISION</span>
            <h2>Make better business possible through technology.</h2>
            <p>To be the preferred partner for digital transformation and business process optimization across industries.</p>
          </article>
          <article className="purpose-card purpose-card-mission">
            <span className="purpose-icon"><Icon name="arrow" size={24} /></span>
            <span className="eyebrow">OUR MISSION</span>
            <h2>Turn business challenges into meaningful progress.</h2>
            <p>We deliver best-in-class ERP and business solutions, provide expert guidance for strategic growth, and foster innovation through modern technology and bespoke software.</p>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="WHAT GUIDES US"
            title="Principles behind every partnership."
            description="The way we work matters just as much as the technology we deliver."
          />
          <div className="value-grid">
            {values.map((value) => (
              <article className="value-card" key={value.title}>
                <span className="icon-tile"><Icon name={value.icon} size={22} /></span>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="team-section">
        <div className="container team-layout">
          <div>
            <div className="eyebrow eyebrow-on-dark"><span />OUR TEAM</div>
            <h2>Meet the minds behind the solutions.</h2>
          </div>
          <div>
            <p>
              We’re a team of experienced professionals united by a passion for innovation and
              excellence. With diverse expertise, we collaborate to solve challenges effectively and
              create lasting value for the businesses we serve.
            </p>
            <p>Whether you need strategic guidance or technical expertise, we’re here to support your success.</p>
          </div>
        </div>
      </section>
      <CtaBanner title="Let’s talk about what your business needs next." description="Bring us your questions, goals, and challenges. We’ll bring an open mind and practical experience." />
    </main>
  );
}
