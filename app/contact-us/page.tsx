import type { Metadata } from "next";
import ContactContent from "../components/contact-content";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact Syneris Solutions about SAP ERP, IT consulting, software development, and business technology.",
};

export default function ContactPage() {
  return <ContactContent />;
}
