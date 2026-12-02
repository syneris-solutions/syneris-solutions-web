import Link from "next/link";
import PageHero from "./page-hero";
import Icon from "./ui-icon";
import InquiryForm from "./inquiry-form";

const consultationTopics = [
  "Identify the challenges slowing your business down.",
  "Review your current technology, processes, and goals.",
  "Outline practical next steps for a digital transformation roadmap.",
];

export default function BookingContent() {
  return (
    <main>
      <PageHero
        eyebrow="COMPLIMENTARY EXPLORATORY CALL"
        title="A clear first step toward better business systems."
        description="Let’s discuss your challenges, understand business operations, evaluate current digital capabilities, and discover opportunities for innovation. Together, we’ll identify effective solutions, explore new possibilities, and create meaningful improvements that support your business goals."
        imageSrc="/images/bookingHero.jpg"
        imageAlt="A professional planning business goals during a working session"
        captionTitle="Plan your next step"
        captionText="Book a free exploratory call"
        captionIcon="calendar"
      >
        <a className="button button-primary" href="#request-consultation">
          Choose a time <Icon name="arrow" size={17} />
        </a>
      </PageHero>

      <section className="section booking-section" id="request-consultation">
        <div className="container booking-layout">
          <aside className="booking-sidebar">
            <div className="eyebrow">
              <span />
              YOUR FIRST CONVERSATION
            </div>
            <h2>Make the next step a more informed one.</h2>
            <p>
              Use this complimentary exploratory call to share where your
              business is today and what you’d like to improve. There’s no
              obligation—just a focused conversation about what could work for
              you.
            </p>
            <p>
              No preparation is required. If a process, report, or system feels
              harder than it should, bring a recent example. We’ll use it to
              understand your priorities and outline practical next steps; if a
              deeper review would help, we’ll agree together on what to prepare
              next. The conversation is exploratory rather than a product demo,
              so we can focus on the questions that matter to your business.
            </p>
            <ul className="booking-benefits">
              {consultationTopics.map((topic) => (
                <li key={topic}>
                  <span>
                    <Icon name="check" size={15} />
                  </span>
                  {topic}
                </li>
              ))}
            </ul>
            <div className="booking-time-note">
              <span>
                <Icon name="clock" size={19} />
              </span>
              <p>
                <strong>Typical call times</strong>
                <small>9:00 AM–4:00 PM · Sri Lanka time</small>
              </p>
            </div>
            <Link className="booking-contact-link" href="/contact-us">
              Have a question first? Contact us <span>→</span>
            </Link>
          </aside>

          <div className="form-card booking-form-card">
            <div className="form-card-heading">
              <span className="form-card-icon">
                <Icon name="calendar" size={21} />
              </span>
              <div>
                <span className="eyebrow">BOOK A CONVERSATION</span>
                <h2>Request a consultation</h2>
              </div>
            </div>
            <p className="form-intro">
              Choose a preferred date and time, and our team will follow up to
              confirm your call.
            </p>
            <InquiryForm kind="booking" />
          </div>
        </div>
      </section>
    </main>
  );
}
