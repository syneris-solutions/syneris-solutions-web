import type { Metadata } from "next";
import IndustriesContent from "../components/industries-content";

export const metadata: Metadata = {
  title: "Industries",
  description: "Explore tailored ERP and software solutions for manufacturing, distribution, professional services, and life sciences.",
};

export default function IndustriesPage() {
  return <IndustriesContent />;
}
