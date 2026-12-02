import type { Metadata } from "next";
import SiteHeader from "./components/site-header";
import SiteFooter from "./components/site-footer";
import BodyMotion from "./components/body-motion";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Syneris Solutions | Technology that moves business forward",
    template: "%s | Syneris Solutions",
  },
  description:
    "Syneris Solutions helps businesses improve operations through SAP ERP, IT consulting, custom software, and practical technology integration.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-theme="light">
      <body>
        <SiteHeader />
        {children}
        <BodyMotion />
        <SiteFooter />
      </body>
    </html>
  );
}
