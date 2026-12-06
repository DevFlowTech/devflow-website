"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import GooglePreferredSource from "@/components/ui/GooglePreferredSource";

const footerLinks = {
  build: [
    { label: "Web Development", href: "/services/web-development" },
    { label: "Custom Software Development", href: "/services/software-development" },
    { label: "SaaS Development", href: "/services/saas-development" },
    { label: "ERP and CRM Development", href: "/services/erp-crm-development" },
    { label: "E-Commerce Development", href: "/services/ecommerce-development" },
    { label: "AI Automation", href: "/services/ai-automation" },
  ],
  grow: [
    { label: "Digital Marketing", href: "/services/digital-marketing" },
    { label: "SEO Services", href: "/services/seo" },
    { label: "Local SEO", href: "/locations/ahmedabad" },
    { label: "AEO and GEO", href: "/services/geo-aeo" },
    { label: "Performance Marketing", href: "/services/performance-marketing" },
    { label: "Conversion Optimization", href: "/services/conversion-optimization" },
  ],
  company: [
    { label: "About DevFlow", href: "/about" },
    { label: "Founders", href: "/about/founders" },
    { label: "Selected Work", href: "/work" },
    { label: "Industries", href: "/industries" },
    { label: "Our Process", href: "/engineering-process" },
    { label: "Pricing", href: "/pricing" },
    { label: "Careers", href: "/careers" },
    { label: "Contact", href: "/contact" },
  ],
  resources: [
    { label: "Blog & Insights", href: "/blog" },
    { label: "Free Tools & Calculators", href: "/resources" },
    { label: "SEO Audit Tool", href: "/resources/tools/seo-audit" },
    { label: "Glossary", href: "/glossary" },
    { label: "Comparisons", href: "/compare" },
    { label: "FAQ", href: "/faq" },
    { label: "Ahmedabad Office", href: "/locations/ahmedabad" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Security & Compliance", href: "/security" },
    { label: "SLA", href: "/sla" },
  ],
};

export default function Footer() {
  const [mounted, setMounted] = useState(false);
  const [callbackEmail, setCallbackEmail] = useState("");
  const [callbackStatus, setCallbackStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [callbackMsg, setCallbackMsg] = useState("");

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(t);
  }, []);

  const emailHref = mounted ? "mailto:info@devflow.co.in" : "#";
  const emailText = mounted ? "info@devflow.co.in" : "info [at] devflow.co.in";

  const handleCallbackSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = callbackEmail.trim();
    if (!trimmed || callbackStatus === "submitting") return;

    setCallbackStatus("submitting");
    setCallbackMsg("");

    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: trimmed,
          name: "Footer Callback Visitor",
          message: "Quick callback requested from website footer.",
          source: "Footer Quick Callback",
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (response.ok) {
        setCallbackStatus("success");
        setCallbackMsg("Request received. We will reach out within 24 hours.");
        setCallbackEmail("");
      } else {
        setCallbackStatus("error");
        setCallbackMsg(
          data.error || "Could not submit right now. Please email info@devflow.co.in."
        );
      }
    } catch {
      setCallbackStatus("error");
      setCallbackMsg("Network error. Please email info@devflow.co.in directly.");
    }
  };

  return (
    <footer className="bg-devflow-peach border-t border-devflow-peach-200 text-slate-700">
      <div className="section-container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10 lg:gap-8">
          {/* Brand Column (lg:col-span-2) */}
          <div className="lg:col-span-2 space-y-5">
            <Link href="/" className="inline-flex items-center gap-3 group">
              <Image
                src="/logo.png"
                alt="DevFlow"
                width={44}
                height={44}
                className="w-11 h-11 object-contain"
              />
              <span className="font-display font-bold text-2xl tracking-tight text-slate-900 group-hover:text-devflow-blue transition-colors">
                DevFlow
              </span>
            </Link>

            <p className="text-slate-600 leading-relaxed text-sm max-w-sm">
              DevFlow is a development and digital growth agency based in
              Ahmedabad, India. We help businesses build websites, custom
              software and digital products while improving online visibility
              through SEO, AI search optimization and digital marketing.
            </p>

            {/* Visible NAP — Local SEO consistency */}
            <div className="space-y-2 text-xs text-slate-600">
              <a
                href={emailHref}
                className="text-devflow-blue hover:underline text-sm font-mono font-medium block"
              >
                {emailText}
              </a>
              <address className="not-italic leading-relaxed">
                <span className="block font-semibold text-slate-900">
                  DevFlow Technology
                </span>
                Opp. Empty Plot, Near Swaminarayan Temple,
                <br />
                Navapura, Sarkhej-Bavla Highway,
                <br />
                Ahmedabad, Gujarat 382210, India
              </address>
              <div className="flex flex-wrap gap-x-4 gap-y-1 font-mono">
                <a
                  href="tel:+919726113311"
                  className="hover:text-devflow-blue transition-colors"
                >
                  +91-97261-13311
                </a>
                <a
                  href="tel:+916355043103"
                  className="hover:text-devflow-blue transition-colors"
                >
                  +91-63550-43103
                </a>
              </div>
            </div>

            {/* Quick Callback Form */}
            <form onSubmit={handleCallbackSubmit} className="space-y-2 max-w-sm pt-2">
              <label
                htmlFor="footer-callback-email"
                className="text-xs font-semibold text-slate-900 block"
              >
                Request a quick callback
              </label>
              <div className="flex gap-2">
                <input
                  id="footer-callback-email"
                  type="email"
                  value={callbackEmail}
                  onChange={(e) => setCallbackEmail(e.target.value)}
                  placeholder="you@company.com"
                  required
                  aria-label="Email address for callback"
                  className="bg-white border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-devflow-blue focus:ring-2 focus:ring-devflow-blue/15 outline-none w-full"
                />
                <button
                  type="submit"
                  disabled={callbackStatus === "submitting"}
                  className="bg-devflow-blue text-white px-4 py-2.5 rounded-xl text-xs font-semibold hover:bg-devflow-blue-700 disabled:opacity-60 transition-colors whitespace-nowrap"
                >
                  {callbackStatus === "submitting" ? "Sending..." : "Send"}
                </button>
              </div>
              {callbackMsg && (
                <p
                  role="status"
                  className={`text-xs ${
                    callbackStatus === "success"
                      ? "text-emerald-700"
                      : "text-red-600"
                  }`}
                >
                  {callbackMsg}
                </p>
              )}
            </form>
          </div>

          {/* Build Column */}
          <div>
            <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-900 mb-4">
              Build
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.build.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-600 hover:text-devflow-blue transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Grow Column */}
          <div>
            <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-900 mb-4">
              Grow
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.grow.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-600 hover:text-devflow-blue transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-900 mb-4">
              Company
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-600 hover:text-devflow-blue transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources & Legal Column */}
          <div>
            <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-900 mb-4">
              Resources
            </h4>
            <ul className="space-y-2.5 mb-6">
              {footerLinks.resources.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-600 hover:text-devflow-blue transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-900 mb-3">
              Governance
            </h4>
            <ul className="space-y-2">
              {footerLinks.legal.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-xs text-slate-500 hover:text-devflow-blue transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Google Preferred Source + Partners Strip */}
        <div className="mt-12 p-5 rounded-2xl border border-slate-200 bg-white flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <span className="text-xs font-mono uppercase tracking-wider text-devflow-blue font-semibold">
              Google Preferred Source
            </span>
            <p className="text-xs text-slate-600">
              Follow DevFlow in Google Search for our latest engineering, SEO, and AI search guides.
            </p>
          </div>
          <div className="shrink-0">
            <GooglePreferredSource variant="inline" theme="light" />
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 pt-6 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} DevFlow Technology. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="https://onpointgroup.ng/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-devflow-blue transition-colors"
            >
              OnPoint Group
            </a>
            <a
              href="https://navafoods.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-devflow-blue transition-colors"
            >
              Nava Foods
            </a>
            <a
              href="https://spontanneous.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-devflow-blue transition-colors"
            >
              Spontanneous
            </a>
            <a
              href="https://prince.devflow.co.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-devflow-blue transition-colors"
            >
              Prince Gajjar
            </a>
            <a
              href="https://rajputbhavin.engineer/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-devflow-blue transition-colors"
            >
              Bhavin Rajput
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
