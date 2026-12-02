import type { Metadata } from "next";
import HomeContent from "./components/home-content";

export const metadata: Metadata = {
  title: "Technology that moves business forward",
};

export default function Home() {
  return <HomeContent />;
}
