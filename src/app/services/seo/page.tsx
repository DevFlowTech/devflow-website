import type { Metadata } from "next";
import { servicesData } from "@/data/servicesData";
import { buildSeoTitle } from "@/lib/utils";
import SeoClient from "./SeoClient";

const service = servicesData["seo"];

export const metadata: Metadata = {
  title: {
    absolute: buildSeoTitle(service.title, " | DevFlow"),
  },
  description: service.metaDescription,
  keywords: service.keywords,
  alternates: {
    canonical: "https://www.devflow.co.in/services/seo",
  },
  openGraph: {
    title: service.title,
    description: service.metaDescription,
    url: "https://www.devflow.co.in/services/seo",
    type: "website",
  },
};

export default function SeoServicePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "@id": "https://www.devflow.co.in/services/seo#service",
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
              "@id": "https://www.devflow.co.in/services/seo",
            },
          }),
        }}
      />
      <SeoClient service={service} />
    </>
  );
}
