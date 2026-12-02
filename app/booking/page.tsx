import type { Metadata } from "next";
import BookingContent from "../components/booking-content";

export const metadata: Metadata = {
  title: "Book a Consultation",
  description: "Request a free exploratory call with Syneris Solutions to discuss your business challenges, SAP ERP, and digital transformation goals.",
};

export default function BookingPage() {
  return <BookingContent />;
}
