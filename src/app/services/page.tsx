import type { Metadata } from "next";
import ServicesClient from "./ServicesClient";

export const metadata: Metadata = {
  title: "Services | Development & Digital Growth",
  description:
    "Explore DevFlow's Build & Grow services: web development, custom software, SaaS, e-commerce, AI automation, technical SEO, AEO/GEO, performance marketing, and CRO.",
  keywords: [
    "web development services",
    "custom software development",
    "digital marketing agency services",
    "SEO and AI search optimization",
    "performance marketing agency",
    "conversion rate optimization",
  ],
  alternates: { canonical: "https://www.devflow.co.in/services" },
  openGraph: {
    title: "Services | DevFlow — Development & Digital Growth",
    description:
      "Full-stack software engineering paired with SEO, AEO/GEO, performance marketing, and conversion optimization.",
    url: "https://www.devflow.co.in/services",
  },
};

export default function ServicesPage() {
  return <ServicesClient />;
}
