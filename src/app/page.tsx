import type { Metadata } from "next";
import HomeClient from "./HomeClient";

export const metadata: Metadata = {
  title: {
    absolute:
      "Digital Marketing & Web Development Agency in Ahmedabad | DevFlow",
  },
  description:
    "Looking for a digital marketing or web development agency in Ahmedabad? DevFlow builds websites, custom software and SEO strategies that help businesses grow.",
  keywords: [
    "Digital marketing agency in Ahmedabad",
    "Web development company in Ahmedabad",
    "Marketing agency in Ahmedabad",
    "Website development company in Ahmedabad",
    "SEO company in Ahmedabad",
    "SEO agency in Ahmedabad",
    "Website design company in Ahmedabad",
    "Digital marketing services in Ahmedabad",
    "AEO and GEO services",
    "DevFlow Technology",
  ],
  alternates: {
    canonical: "https://www.devflow.co.in",
  },
  openGraph: {
    title: "Digital Marketing & Web Development Agency in Ahmedabad | DevFlow",
    description:
      "Looking for a digital marketing or web development agency in Ahmedabad? DevFlow builds websites, custom software and SEO strategies that help businesses grow.",
    url: "https://www.devflow.co.in",
    type: "website",
  },
};

export default function Home() {
  return <HomeClient />;
}
