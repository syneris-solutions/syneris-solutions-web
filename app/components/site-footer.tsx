import Link from "next/link";
import Image from "next/image";
import Icon from "./ui-icon";

const links = [
  { label: "Home", href: "/" },
  { label: "About us", href: "/about-us" },
  { label: "SAP Business One", href: "/sap-business-one" },
  { label: "SAP S/4HANA", href: "/sap-s4-hana" },
  { label: "Industries", href: "/industries" },
  { label: "Careers", href: "/careers" },
  { label: "Book a consultation", href: "/booking" },
  { label: "Contact", href: "/contact-us" },
];

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link
            className="footer-logo"
            href="/"
            aria-label="Syneris Solutions home"
          >
            <Image
              src="/images/logo/synerislogoinitial.png"
              alt="Syneris Solutions"
              width={2123}
              height={502}
              sizes="166px"
            />
          </Link>
          <p>
            Practical technology. Thoughtful partnership. Better business
            outcomes.
          </p>
          <a className="footer-email" href="mailto:info@syneris.solutions">
            <Icon name="mail" size={17} /> info@syneris.solutions
          </a>
          <div className="footer-socials" aria-label="Social and location links">
            <a
              className="footer-social-button"
              href="https://api.whatsapp.com/send/?phone=%2B94772268415&text&app_absent=0"
              target="_blank"
              rel="noreferrer"
              aria-label="Message Syneris Solutions on WhatsApp"
              title="WhatsApp"
            >
              <Icon name="whatsapp" size={19} />
            </a>
            <a
              className="footer-social-button"
              href="https://www.linkedin.com/company/105643401/"
              target="_blank"
              rel="noreferrer"
              aria-label="Syneris Solutions on LinkedIn"
              title="LinkedIn"
            >
              <Icon name="linkedin" size={19} />
            </a>
            <a
              className="footer-social-button"
              href="https://maps.google.com/?q=Parkland+Building+Colombo+Sri+Lanka"
              target="_blank"
              rel="noreferrer"
              aria-label="Find Syneris Solutions on Google Maps"
              title="Google Maps"
            >
              <Icon name="pin-fill" size={19} />
            </a>
          </div>
        </div>

        <div className="footer-links">
          <h2>Explore</h2>
          {links.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </div>

        <div className="footer-contact">
          <h2>Let’s connect</h2>
          <p>
            <Icon name="pin" size={18} />
            Level 12, Parkland Building,
            <br />
            No. 33, Park Street,
            <br />
            Colombo 00200, Sri Lanka
          </p>
          <a href="tel:+94772268415">
            <Icon name="phone" size={17} />
            +94 77 226 8415
          </a>
          <a href="tel:+94771510709">
            <Icon name="phone" size={17} />
            +94 77 151 0709
          </a>
          <a
            className="social-link"
            href="https://www.linkedin.com/company/105643401/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn <Icon name="arrow" size={15} />
          </a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© Syneris Solutions (Pvt) Ltd.</span>
        <span>Technology with purpose.</span>
      </div>
    </footer>
  );
}
