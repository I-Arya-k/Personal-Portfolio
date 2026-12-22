import type { Metadata } from "next";
import HomeClient from "@/components/HomeClient";
import { PROFILE } from "@/data/profile";

export const metadata: Metadata = {
  title: `${PROFILE.name} — Frontend Developer | UI & Responsive Web Design`,
  description:
    "Personal portfolio of Arya Khanal — Frontend developer and BSc (Hons) IT student in Kathmandu building responsive multi-page websites, interactive UIs, and editorial web experiences.",
  alternates: {
    canonical: "/"
  }
};

export default function HomePage() {
  return <HomeClient />;
}
