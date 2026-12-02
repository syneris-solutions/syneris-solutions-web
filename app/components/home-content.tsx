import Link from "next/link";
import Image from "next/image";
import Icon from "./ui-icon";
import SectionHeading from "./section-heading";

const services = [
  {
    icon: "chart" as const,
    title: "IT consulting & strategy",
    description:
      "Make confident technology decisions with a clear view of your business needs, priorities, and next steps.",
  },
  {
    icon: "layers" as const,
    title: "ERP implementation & support",
    description:
      "Bring finance, operations, inventory, and reporting together with SAP Business One or SAP S/4HANA.",
  },
  {
    icon: "code" as const,
    title: "Custom software & integration",
    description:
      "Connect your tools and extend your systems with software designed around the way your business works.",
  },
  {
    icon: "sparkle" as const,
    title: "Business process improvement",
    description:
      "Find bottlenecks, simplify workflows, and build practical improvements into your day-to-day operations.",
  },
];

const assessmentSteps = [
  {
    icon: "people" as const,
    title: "Identifying Your Pain Points",
    description:
      "We’ll work with you to uncover the process bottlenecks, technology gaps, and day-to-day challenges holding your business back.",
  },
  {
    icon: "chart" as const,
    title: "Assessing Your Digital Transformation Journey",
    description:
      "Together, we’ll review your current technology, processes, and goals—whether you’re just getting started or ready for the next stage.",
  },
  {
    icon: "arrow" as const,
    title: "Designing Your Roadmap for Digital Transformation",
    description:
      "We’ll outline practical steps, tools, and strategies to improve efficiency, strengthen customer experience, and support sustainable growth.",
  },
];

const industries = [
  "Manufacturing",
  "Trading & distribution",
  "Professional services",
  "Life sciences",
];

export default function HomeContent() {
  return (
    <main>
      <section className="home-hero">
        <video
          className="home-hero-video"
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          aria-hidden="true"
          tabIndex={-1}
        >
          <source src="/images/homeHeroBackVideo.mp4" type="video/mp4" />
        </video>
        <div className="home-hero-inner">
          <div className="home-hero-copy">
            <div className="eyebrow eyebrow-on-dark">
              <span />
              YOUR STRATEGIC TECHNOLOGY PARTNER
            </div>
            <h1>
              Technology that makes business <em>work better.</em>
            </h1>
            <p>
              From SAP ERP to tailored software, we help ambitious businesses
              connect their systems, simplify operations, and move forward with
              confidence.
            </p>
            <div className="hero-actions">
              <Link className="button button-accent" href="/booking">
                Book a free consultation <Icon name="arrow" size={17} />
              </Link>
              <Link className="text-link text-link-light" href="/about-us">
                Get to know us <span aria-hidden="true">→</span>
              </Link>
            </div>
            <div className="hero-proof">
              <span className="proof-check">
                <Icon name="check" size={15} />
              </span>
              <span>
                People-first partnership <i /> Practical, lasting solutions
              </span>
            </div>
          </div>
          <div className="home-hero-image">
            <div className="hero-image-frame">
              <Image
                src="/images/homeHero.jpg"
                alt="A business professional interacting with digital business analytics"
                fill
                priority
                sizes="(max-width: 800px) 100vw, 48vw"
              />
            </div>
            <div className="hero-float-card">
              <span className="float-icon">
                <Icon name="sparkle" size={19} />
              </span>
              <span>
                <strong>Smart solutions for a digital future</strong>
                <small>Expert IT consulting for business growth</small>
              </span>
            </div>
            <span className="hero-image-orbit" aria-hidden="true" />
          </div>
        </div>
        <div className="hero-bottom-line">
          <span>ERP & business systems</span>
          <i />
          <span>Technology consulting</span>
          <i />
          <span>Software integration</span>
        </div>
      </section>

      <section className="section section-services" id="solutions">
        <div className="container">
          <SectionHeading
            eyebrow="WHAT WE DO"
            title="Technology should move your business forward."
            description="We bring the right people, platforms, and processes together to solve real business challenges."
          />
          <div className="service-grid">
            {services.map((service, index) => (
              <article className="service-card" key={service.title}>
                <span className="icon-tile">
                  <Icon name={service.icon} size={23} />
                </span>
                <span className="card-index">0{index + 1}</span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <Link
                  className="card-link"
                  href={index === 1 ? "/sap-business-one" : "/contact-us"}
                >
                  Explore service <Icon name="arrow" size={16} />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section assessment-section">
        <div className="container assessment-layout">
          <div className="assessment-intro">
            <div className="eyebrow">
              <span />
              COMPLIMENTARY EXPLORATORY CALL
            </div>
            <h2>Transformation readiness assessment</h2>
            <p>
              Our free consultation gives you a clear view of where your
              business is today and what could move it forward. We’ll identify
              your pain points, assess your digital transformation journey, and
              shape a practical roadmap around your goals.
            </p>
            <div className="assessment-callout">
              <p>Schedule your free exploratory call today.</p>
              <Link className="button button-primary" href="/booking">
                Book now <Icon name="arrow" size={17} />
              </Link>
            </div>
          </div>
          <div className="assessment-visual">
            <Image
              src="/images/clearerpath.png"
              alt="A business leader viewing a connected global industry and supply chain network"
              fill
              sizes="(max-width: 800px) 100vw, 54vw"
              style={{ objectPosition: "center 55%" }}
            />
            <div className="assessment-visual-caption">
              <span className="assessment-visual-icon">
                <Icon name="sparkle" size={20} />
              </span>
              <span>
                <strong>A clearer path forward</strong>
                <small>Insight-led guidance for your next stage</small>
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="section health-check-section">
        <div className="container">
          <SectionHeading
            eyebrow="A CLEAR PICTURE. A PRACTICAL PLAN."
            title="Digital health check"
            description="A focused review of your processes, technology, and goals—followed by practical next steps for your business."
          />
          <div className="health-check-grid">
            {assessmentSteps.map((step, index) => (
              <article
                className={`health-check-card${index === 0 ? " health-check-card-featured" : ""}`}
                key={step.title}
              >
                <div className="health-check-card-top">
                  <span className="icon-tile">
                    <Icon name={step.icon} size={22} />
                  </span>
                  <span className="card-index">0{index + 1}</span>
                </div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
                {index === 0 && (
                  <Link className="card-link" href="/booking">
                    Book now <Icon name="arrow" size={16} />
                  </Link>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section erp-section">
        <div className="container">
          <SectionHeading
            eyebrow="SAP ERP SOLUTIONS"
            title="The right ERP for the next stage of your business."
            description="Plan, implement, and support connected SAP solutions with an experienced technology partner by your side."
          />
          <div className="erp-grid">
            <article className="erp-card erp-card-one">
              <div className="erp-card-top">
                <h3>SAP Business One</h3>
                <span className="erp-label">For growing businesses</span>
              </div>
              <div className="erp-dashboard">
                <Image
                  src="/images/sap/business-one-dashboard.png"
                  alt="SAP Business One dashboard with sales, purchase, and business partner analytics"
                  fill
                  sizes="(max-width: 800px) 100vw, 46vw"
                />
              </div>
              <div className="erp-card-content">
                <p>
                  A complete, integrated ERP for small and midsize businesses.
                  Bring finance, purchasing, inventory, sales, and reporting
                  into one clear view.
                </p>
                <Link className="card-link" href="/sap-business-one">
                  Discover Business One <Icon name="arrow" size={16} />
                </Link>
              </div>
            </article>
            <article className="erp-card">
              <div className="erp-card-top">
                <h3>SAP S/4HANA</h3>
                <span className="erp-label">For complex operations</span>
              </div>
              <div className="erp-dashboard">
                <Image
                  src="/images/sap/s4hana-dashboard.png"
                  alt="SAP S/4HANA dashboard with finance and customer operations tiles"
                  fill
                  sizes="(max-width: 800px) 100vw, 46vw"
                />
              </div>
              <div className="erp-card-content">
                <p>
                  A next-generation ERP suite for organizations looking to
                  connect enterprise-wide operations with real-time insight and
                  intelligent processes.
                </p>
                <Link className="card-link" href="/sap-s4-hana">
                  Discover SAP S/4HANA <Icon name="arrow" size={16} />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section industries-section">
        <div className="container industries-layout">
          <div>
            <div className="eyebrow">
              <span />
              INDUSTRIES WE SUPPORT
            </div>
            <h2>Built around the realities of your industry.</h2>
            <p>
              Every sector has its own moving parts. We tailor ERP and software
              solutions to your operational needs, so the technology fits the
              work—not the other way around.
            </p>
            <Link className="text-link" href="/industries">
              See how we support your industry <span>→</span>
            </Link>
          </div>
          <div className="industry-pills">
            {industries.map((industry, index) => (
              <Link className="industry-pill" href="/industries" key={industry}>
                <span className="industry-pill-icon">
                  <Icon
                    name={
                      ["building", "layers", "people", "shield"][index] as
                        | "building"
                        | "layers"
                        | "people"
                        | "shield"
                    }
                    size={21}
                  />
                </span>
                <span>{industry}</span>
                <Icon name="arrow" size={16} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section home-promos-section">
        <div className="container home-promos-grid">
          <article className="home-promo-card home-contact-card">
            <span className="home-contact-icon">
              <Icon name="mail" size={24} />
            </span>
            <div className="home-contact-copy">
              <span className="eyebrow">GET IN TOUCH</span>
              <h2>Let’s talk about your next step.</h2>
              <p>
                Have a question about IT, ERP, or software integration? Our team
                is ready to help.
              </p>
            </div>
            <Link className="button button-light" href="/contact-us">
              Contact us <Icon name="arrow" size={16} />
            </Link>
          </article>
          <article className="home-promo-card home-careers-card">
            <span className="home-careers-icon">
              <Icon name="people" size={24} />
            </span>
            <div className="home-careers-copy">
              <span className="eyebrow">GROW WITH US</span>
              <h2>Good work starts with good people.</h2>
              <p>Meet the team behind thoughtful technology solutions.</p>
              <Link className="button button-outline" href="/careers">
                Explore careers <Icon name="arrow" size={16} />
              </Link>
            </div>
          </article>
          <article className="home-promo-card home-booking-card">
            <div>
              <span className="eyebrow">LET’S MOVE FORWARD</span>
              <h2>Let’s make your next move a smarter one.</h2>
              <p>
                Tell us where you want to go. We’ll help you work out a
                practical way to get there.
              </p>
            </div>
            <Link className="button button-primary" href="/booking">
              Book a free consultation <Icon name="arrow" size={16} />
            </Link>
          </article>
        </div>
      </section>
    </main>
  );
}
