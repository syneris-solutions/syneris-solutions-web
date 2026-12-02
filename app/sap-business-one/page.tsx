import type { Metadata } from "next";
import SapContent from "../components/sap-content";

export const metadata: Metadata = {
  title: "SAP Business One",
  description: "Connect finance, operations, inventory, and reporting with SAP Business One implementation and support from Syneris Solutions.",
};

export default function SapBusinessOnePage() {
  return <SapContent solution="business-one" />;
}
