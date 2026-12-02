import type { Metadata } from "next";
import CareersContent from "../components/careers-content";

export const metadata: Metadata = {
  title: "Careers",
  description: "Explore careers at Syneris Solutions and connect with a team solving business challenges through technology.",
};

export default function CareersPage() {
  return <CareersContent />;
}
