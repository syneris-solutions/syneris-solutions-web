import type { Metadata } from "next";
import SapContent from "../components/sap-content";

export const metadata: Metadata = {
  title: "SAP S/4HANA",
  description: "Explore SAP S/4HANA implementation and support for connected operations, real-time insight, and digital transformation.",
};

export default function SapS4HanaPage() {
  return <SapContent solution="s4-hana" />;
}
