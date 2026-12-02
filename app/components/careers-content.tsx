import Link from "next/link";
import PageHero from "./page-hero";
import Icon from "./ui-icon";
import SectionHeading from "./section-heading";

const qualities = [
  {
    icon: "sparkle" as const,
    title: "Keep learning",
    description:
      "Technology and business keep changing. We value curiosity and a willingness to grow.",
  },
  {
    icon: "people" as const,
    title: "Work as one team",
    description:
      "Great outcomes come from listening, sharing knowledge, and working together.",
  },
  {
    icon: "shield" as const,
    title: "Make a real difference",
    description:
      "We care about the value our work creates for the people and businesses we support.",
  },
  {
    icon: "globe" as const,
    title: "Welcome every perspective",
    description:
      "Different experiences help us understand challenges and create more thoughtful solutions.",
  },
];

export default function CareersContent() {
  return (
    <main>
      <PageHero
        eyebrow="CAREERS AT SYNERIS"
        title="Do meaningful work with people who care how it’s done."
        description="We’re a team of technology and business professionals who believe in thoughtful collaboration, practical ideas, and helping clients move forward."
        imageSrc="/images/careersHero.jpg"
        imageAlt="A team sharing ideas around a workplace table"
        captionTitle="Do meaningful work with us"
        captionText="Build solutions with a collaborative team"
        captionIcon="people"
      >
        <a className="button button-primary" href="mailto:info@syneris.solutions?subject=Careers%20at%20Syneris">Introduce yourself <Icon name="arrow" size={17} /></a>
      </PageHero>

      <section className="section careers-values-section">
        <div className="container">
          <SectionHeading
            eyebrow="LIFE AT SYNERIS"
            title="Bring your perspective. Build better solutions."
            description="We combine business understanding and technical expertise to solve challenges that matter. Our best work happens when people bring curiosity, care, and different points of view."
          />
          <div className="value-grid careers-values">
            {qualities.map((quality) => (
              <article className="value-card" key={quality.title}>
                <span className="icon-tile"><Icon name={quality.icon} size={22} /></span>
                <h3>{quality.title}</h3>
                <p>{quality.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="careers-openings-section">
        <div className="container careers-bottom-grid">
          <article className="openings-card">
            <span className="openings-icon">
              <Icon name="people" size={25} />
            </span>
            <div className="openings-card-content">
              <div className="openings-card-heading">
                <span className="eyebrow">OPPORTUNITIES</span>
                <span className="opening-status">
                  <i /> Career enquiries
                </span>
              </div>
              <h2>Bring your curiosity. Let’s start a conversation.</h2>
              <p>
                We’re glad to hear from thoughtful people interested in
                technology, ERP, and helping businesses work better. Share a
                short introduction and your CV so our team can learn more about
                you.
              </p>
              <Link
                className="button button-primary"
                href="mailto:info@syneris.solutions?subject=Careers%20at%20Syneris"
              >
                Email your introduction <Icon name="arrow" size={16} />
              </Link>
            </div>
          </article>
          <aside className="careers-about-card">
            <div>
              <span className="eyebrow">LET’S MOVE FORWARD</span>
              <h2>Meet the people behind Syneris.</h2>
              <p>Learn more about our team and the solutions we deliver.</p>
            </div>
            <Link className="button button-light" href="/about-us">
              About Syneris <Icon name="arrow" size={16} />
            </Link>
          </aside>
        </div>
      </section>
    </main>
  );
}
