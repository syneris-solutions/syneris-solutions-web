import type { Metadata } from "next";
import SiteHeader from "./components/site-header";
import SiteFooter from "./components/site-footer";
import BodyMotion from "./components/body-motion";
import "./globals.css";

const siteUrl =
  process.env.SITE_URL ||
  (process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Syneris Solutions (Pvt) Ltd",
    template: "%s | Syneris Solutions",
  },
  description: "Empowering Your Business Through Technology",
  openGraph: {
    type: "website",
    siteName: "Syneris Solutions (Pvt) Ltd",
    title: "Syneris Solutions (Pvt) Ltd",
    description: "Empowering Your Business Through Technology",
    images: [
      {
        url: "/shareicon.png",
        width: 478,
        height: 478,
        alt: "Syneris Solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Syneris Solutions (Pvt) Ltd",
    description: "Empowering Your Business Through Technology",
    images: ["/shareicon.png"],
  },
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
