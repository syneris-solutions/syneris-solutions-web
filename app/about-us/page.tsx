import type { Metadata } from "next";
import AboutContent from "../components/about-content";

export const metadata: Metadata = {
  title: "About Us",
  description: "Get to know Syneris Solutions, an IT consultancy and technology solutions partner focused on ERP, software, and business transformation.",
};

export default function AboutPage() {
  return <AboutContent />;
}
