import Link from "next/link";
import PageHero from "./page-hero";
import Icon from "./ui-icon";
import InquiryForm from "./inquiry-form";

export default function ContactContent() {
  return (
    <main>
      <PageHero
        eyebrow="CONTACT SYNERIS"
        title="Let’s talk about what your business needs."
        description="Have a question, a project in mind, or a challenge you’re currently working through? Whether you’re looking for professional guidance, exploring a new idea, need support with an existing project, or simply want to discuss how we can help, we’d be delighted to hear from you. "
        imageSrc="/images/contactHero.jpg"
        imageAlt="A smartphone displaying a digital business application"
        captionTitle="Let’s start a conversation"
        captionText="Talk to our team about what’s next"
        captionIcon="mail"
      >
        <a className="button button-primary" href="#send-message">
          Send us a message <Icon name="arrow" size={17} />
        </a>
      </PageHero>

      <section className="section contact-section" id="send-message">
        <div className="container contact-layout">
          <aside className="contact-sidebar">
            <div className="eyebrow">
              <span />
              WE’RE HERE TO HELP
            </div>
            <h2>Better yet, let’s connect in person.</h2>
            <p>
              We value the people we work with. Visit our Colombo office during
              business hours or reach out by phone or email.
            </p>

            <div className="contact-detail">
              <span className="contact-detail-icon">
                <Icon name="pin" size={20} />
              </span>
              <div>
                <h3>Visit us</h3>
                <p>
                  Level 12, Parkland Building,
                  <br />
                  No. 33, Park Street,
                  <br />
                  Colombo 00200, Sri Lanka
                </p>
                <a
                  href="https://maps.google.com/?q=Parkland+Building+Colombo+Sri+Lanka"
                  target="_blank"
                  rel="noreferrer"
                >
                  Get directions <Icon name="arrow" size={14} />
                </a>
              </div>
            </div>
            <div className="contact-detail">
              <span className="contact-detail-icon">
                <Icon name="phone" size={19} />
              </span>
              <div>
                <h3>Call our team</h3>
                <a href="tel:+94772268415">+94 77 226 8415</a>
                <a href="tel:+94771510709">+94 77 151 0709</a>
              </div>
            </div>
            <div className="contact-detail">
              <span className="contact-detail-icon">
                <Icon name="mail" size={19} />
              </span>
              <div>
                <h3>Email us</h3>
                <a href="mailto:info@syneris.solutions">
                  info@syneris.solutions
                </a>
              </div>
            </div>
            <div className="contact-detail">
              <span className="contact-detail-icon">
                <Icon name="people" size={19} />
              </span>
              <div>
                <h3>Message us on WhatsApp</h3>
                <a
                  href="https://wa.me/94772268415"
                  target="_blank"
                  rel="noreferrer"
                >
                  Start a conversation <Icon name="arrow" size={14} />
                </a>
              </div>
            </div>
            <div className="contact-sidebar-cta">
              <span>Looking for a longer conversation?</span>
              <Link href="/booking">
                Book a free exploratory call <span>→</span>
              </Link>
            </div>
          </aside>

          <div className="form-card contact-form-card">
            <div className="form-card-heading">
              <span className="form-card-icon">
                <Icon name="mail" size={21} />
              </span>
              <div>
                <span className="eyebrow">GET IN TOUCH</span>
                <h2>Send us a message</h2>
              </div>
            </div>
            <p className="form-intro">
              Share a few details and the right person from our team will get
              back to you.
            </p>
            <InquiryForm kind="contact" />
          </div>
        </div>
      </section>

      <section
        className="contact-map-section"
        aria-labelledby="contact-map-heading"
      >
        <div className="container">
          <div className="contact-map-header">
            <div>
              <div className="eyebrow">
                <span />
                FIND OUR OFFICE
              </div>
              <h2 id="contact-map-heading">Visit Syneris in Colombo.</h2>
            </div>
            <p className="contact-map-address">
              Level 12, Parkland Building, No. 33 Park Street, Colombo 00200,
              Sri Lanka
            </p>
          </div>
          <div className="contact-map-frame">
            <iframe
              src="https://www.google.com/maps?q=Parkland+Building%2C+No.+33+Park+Street%2C+Colombo+00200%2C+Sri+Lanka&z=16&output=embed"
              title="Map showing the Syneris Solutions office at Parkland Building in Colombo"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>
    </main>
  );
}
