import { JetBrains_Mono, Plus_Jakarta_Sans, Outfit } from "next/font/google";
import type { Metadata, Viewport } from "next";
import dynamic from "next/dynamic";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageWrapper from "@/components/layout/PageWrapper";
import StructuredData from "@/components/SEO/StructuredData";
import ServerStructuredData from "@/components/SEO/ServerStructuredData";
import ScrollProgress from "@/components/ui/ScrollProgress";
import CustomCursor from "@/components/ui/CustomCursor";

// Dynamically import heavy components that are not in the initial viewport
// These are code-split into separate chunks to optimize the critical rendering path
const CookieBanner = dynamic(() => import("@/components/ui/CookieBanner"));
// Third-party trackers only mount after the visitor accepts cookies; kept out
// of the initial bundle since it renders nothing pre-consent.
const AnalyticsProvider = dynamic(
  () => import("@/components/analytics/AnalyticsProvider"),
);
const AIChatbot = dynamic(() => import("@/components/ui/AIChatbot"));
const BackToTop = dynamic(() => import("@/components/ui/BackToTop"));
const FloatingContact = dynamic(
  () => import("@/components/ui/FloatingContact"),
);

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-serif",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

// Base URL for the site
const siteUrl = "https://www.devflow.co.in";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#ffffff",
};

export const metadata: Metadata = {
  // Basic metadata
  title: {
    default: "DevFlow | Development & Digital Growth Agency",
    template: "%s | DevFlow",
  },
  description:
    "DevFlow is a development-led digital growth agency. We build high-performing websites, custom software, and SaaS—paired with SEO, AEO/GEO, and performance marketing.",
  keywords: [
    "web development and digital marketing agency",
    "custom software development company",
    "full service digital agency",
    "SEO and AI search optimization",
    "generative engine optimization",
    "answer engine optimization",
    "SaaS development company",
    "performance marketing agency",
    "DevFlow Technology",
    "digital marketing agency Ahmedabad",
    "web development company India",
  ],

  // Authorship
  authors: [{ name: "DevFlow Technology", url: siteUrl }],
  creator: "DevFlow Technology",
  publisher: "DevFlow Technology",

  // Canonical URL
  metadataBase: new URL(siteUrl),

  // Hreflang alternates for international SEO
  alternates: {
    canonical: siteUrl,
    languages: {
      "en-IN": siteUrl,
      en: siteUrl,
      "x-default": siteUrl,
    },
  },

  // Category
  category: "technology",

  // App info
  applicationName: "DevFlow Technology",
  generator: "Next.js",
  referrer: "origin-when-cross-origin",

  // Format detection
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },

  // Open Graph
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "DevFlow",
    title: "DevFlow | Development & Digital Growth Agency",
    description:
      "We build high-performing websites, custom software, and SaaS—then grow them with technical SEO, AI search visibility (AEO/GEO), and performance marketing.",
    images: [
      {
        url: `${siteUrl}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "DevFlow — Development & Digital Growth Agency",
        type: "image/jpeg",
      },
    ],
  },

  // Twitter
  twitter: {
    card: "summary_large_image",
    site: "@devflowtechnology",
    creator: "@devflowtechnology",
    title: "DevFlow | Development & Digital Growth Agency",
    description:
      "We build high-performing websites, custom software, and SaaS—then grow them with SEO, AEO/GEO, and performance marketing.",
    images: {
      url: `${siteUrl}/og-image.jpg`,
      alt: "DevFlow — Development & Digital Growth Agency",
    },
  },

  // Robots
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  // Icons - for PWA and browsers
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },

  // Manifest for PWA support
  manifest: "/manifest.json",

  // Verification - Add your verification codes here when available
  verification: {
    google: "IJZYTQnYmXmv2GZFC7FysA5C3Ub5cNHu6Qy_AjDEniY",
    yandex: "242eb7ac95e2b57c",
  },

  // Other metadata
  other: {
    "msapplication-TileColor": "#ffffff",
    "msapplication-config": "/browserconfig.xml",
    "mobile-web-app-capable": "yes",
    "apple-mobile-web-app-capable": "yes",
    "apple-mobile-web-app-status-bar-style": "default",
    "apple-mobile-web-app-title": "DevFlow",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en-IN"
      className={`scroll-smooth ${outfit.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        {/* Ahrefs Site Verification */}
        <meta
          name="ahrefs-site-verification"
          content="d6c511f2a7c1ba94494fe6db3616dbd8fe4fae349b1ca7a505ce5496e24e7a28"
        />

        {/* DNS prefetch & preconnect for external resources */}
        <link rel="dns-prefetch" href="https://www.google-analytics.com" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://news.google.com" />
        <link
          rel="preconnect"
          href="https://news.google.com"
          crossOrigin="anonymous"
        />

        {/* Google Official Preferred Sources / Subscribe with Google Publisher Library */}
        <script async src="https://news.google.com/swg/js/v1/publisher.js" />

        {/* LLMs.txt - AI search engine manifest */}
        <link
          rel="alternate"
          type="text/plain"
          href="https://www.devflow.co.in/llms.txt"
          title="LLM Manifest"
        />

        {/* Server-rendered structured data — visible to AI crawlers in raw HTML */}
        <ServerStructuredData />
      </head>
      <body className={`${plusJakartaSans.className} antialiased`}>
        {/* Custom 3D Geared Steel Animated Cursor */}
        <CustomCursor />

        {/* Consent-gated analytics (GA, Clarity, GTM, Ahrefs) — only mount
            after the visitor accepts cookies, see AnalyticsProvider */}
        <AnalyticsProvider />

        {/* Scroll Progress Bar */}
        <ScrollProgress />

        {/* Structured Data for SEO */}
        <StructuredData />

        {/* Skip to main content for accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-devflow-green focus:text-devflow-dark focus:rounded-lg focus:font-medium"
        >
          Skip to main content
        </a>

        {/* Navigation */}
        <Navbar />

        {/* Main content */}
        <PageWrapper>{children}</PageWrapper>

        {/* Footer */}
        <Footer />

        {/* Back to Top Button */}
        <BackToTop />

        {/* Floating Contact Button */}
        <FloatingContact />

        {/* AI Chatbot Assistant */}
        <AIChatbot />

        {/* Cookie Consent Banner (dynamically loaded) */}
        <CookieBanner />
      </body>
    </html>
  );
}
