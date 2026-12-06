import type { Metadata } from "next";
import { servicesData } from "@/data/servicesData";
import { buildSeoTitle } from "@/lib/utils";
import WebDevClient from "./WebDevClient";

const service = servicesData["web-development"];

export const metadata: Metadata = {
  title: {
    absolute: buildSeoTitle(service.title, " | DevFlow"),
  },
  description: service.metaDescription,
  keywords: service.keywords,
  alternates: {
    canonical: "https://www.devflow.co.in/services/web-development",
  },
  openGraph: {
    title: service.title,
    description: service.metaDescription,
    url: "https://www.devflow.co.in/services/web-development",
    type: "website",
  },
};

export default function WebDevelopmentPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "@id": "https://www.devflow.co.in/services/web-development#service",
            name: service.title,
            description: service.metaDescription,
            provider: {
              "@type": "Organization",
              "@id": "https://www.devflow.co.in/#organization",
            },
            areaServed: [
              { "@type": "City", name: "Ahmedabad" },
              { "@type": "Country", name: "India" },
              { "@type": "Country", name: "United States" },
            ],
            mainEntityOfPage: {
              "@type": "WebPage",
              "@id": "https://www.devflow.co.in/services/web-development",
            },
          }),
        }}
      />
      <WebDevClient service={service} />
    </>
  );
}
