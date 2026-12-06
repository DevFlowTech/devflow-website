"use client";

import Link from "next/link";
import { FiArrowRight, FiArrowUpRight, FiCode, FiTrendingUp } from "react-icons/fi";

const buildServices = [
  {
    title: "Web Development",
    desc: "Fast, accessible marketing websites and web applications built with SEO and conversion in mind.",
    href: "/services/web-development",
  },
  {
    title: "Custom Software Development",
    desc: "Tailored internal tools, customer portals, and business platforms with 100% source code ownership.",
    href: "/services/software-development",
  },
  {
    title: "SaaS Development",
    desc: "Multi-tenant web products engineered for reliability, clean billing, and rapid iteration.",
    href: "/services/saas-development",
  },
  {
    title: "E-Commerce Development",
    desc: "High-converting storefronts, streamlined checkouts, and inventory/ERP API integrations.",
    href: "/services/ecommerce-development",
  },
  {
    title: "ERP & CRM Systems",
    desc: "Unified operational and sales systems built around your exact workflows with zero per-seat fees.",
    href: "/services/erp-crm-development",
  },
  {
    title: "AI Agents & Automation",
    desc: "Practical workflow automation, document processing, and RAG search pipelines.",
    href: "/services/ai-automation",
  },
];

const growServices = [
  {
    title: "Search Engine Optimization (SEO)",
    desc: "Technical audits, clean architecture, and search-intent content that drives compounding organic leads.",
    href: "/services/seo",
  },
  {
    title: "AEO & GEO (AI Search)",
    desc: "Answer-first formatting, entity schema, and crawlability for ChatGPT, Perplexity, and AI Overviews.",
    href: "/services/geo-aeo",
  },
  {
    title: "Digital Marketing",
    desc: "Full-funnel acquisition connecting content, search, landing pages, and CRM attribution.",
    href: "/services/digital-marketing",
  },
  {
    title: "Performance Marketing",
    desc: "Disciplined Google Ads and paid social campaigns backed by fast, message-matched landing pages.",
    href: "/services/performance-marketing",
  },
  {
    title: "Conversion Rate Optimization (CRO)",
    desc: "UX, copy, speed, and form improvements that turn more of your existing traffic into customers.",
    href: "/services/conversion-optimization",
  },
];

export default function ServicesClient() {
  return (
    <main className="min-h-screen bg-white text-slate-900 pt-32 pb-20">
      <div className="section-container space-y-20">
        {/* Header */}
        <div className="max-w-3xl space-y-5">
          <span className="text-xs font-mono uppercase tracking-wider text-devflow-blue font-semibold block">
            Services
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 leading-tight">
            Engineering and growth, built to work together.
          </h1>
          <p className="text-lg text-slate-600 leading-relaxed">
            Whether you need a custom product built from scratch, a faster
            website that ranks, or a marketing engine that converts, every
            service is delivered by one accountable team.
          </p>
        </div>

        {/* BUILD Pillar */}
        <section className="space-y-8">
          <div className="flex items-center gap-3 pb-4 border-b border-slate-200">
            <div className="w-10 h-10 rounded-xl bg-devflow-blue text-white flex items-center justify-center">
              <FiCode className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-devflow-blue font-semibold block">
                01 · Build
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                Development &amp; Engineering
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {buildServices.map((service) => (
              <Link
                key={service.href}
                href={service.href}
                className="group rounded-2xl border border-slate-200 bg-slate-50/50 p-6 hover:bg-white hover:border-devflow-blue/60 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <h3 className="font-display text-lg font-bold text-slate-900 group-hover:text-devflow-blue transition-colors">
                      {service.title}
                    </h3>
                    <FiArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-devflow-blue shrink-0" />
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {service.desc}
                  </p>
                </div>
                <span className="mt-5 text-xs font-semibold text-devflow-blue">
                  Explore service →
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* GROW Pillar */}
        <section className="space-y-8">
          <div className="flex items-center gap-3 pb-4 border-b border-slate-200">
            <div className="w-10 h-10 rounded-xl bg-devflow-blue-900 text-white flex items-center justify-center">
              <FiTrendingUp className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-devflow-blue font-semibold block">
                02 · Grow
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                Digital Marketing &amp; Search Visibility
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {growServices.map((service) => (
              <Link
                key={service.href}
                href={service.href}
                className="group rounded-2xl border border-slate-200 bg-slate-50/50 p-6 hover:bg-white hover:border-devflow-blue/60 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <h3 className="font-display text-lg font-bold text-slate-900 group-hover:text-devflow-blue transition-colors">
                      {service.title}
                    </h3>
                    <FiArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-devflow-blue shrink-0" />
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {service.desc}
                  </p>
                </div>
                <span className="mt-5 text-xs font-semibold text-devflow-blue">
                  Explore service →
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* CTA Banner */}
        <div className="rounded-2xl bg-devflow-blue-900 text-white p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-xl space-y-2">
            <h2 className="font-display text-2xl sm:text-3xl font-bold">
              Need both a build and a growth plan?
            </h2>
            <p className="text-blue-100 text-sm sm:text-base">
              Tell us what you&apos;re working on and we&apos;ll recommend the
              leanest path to launch and grow.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-xl bg-white text-devflow-blue-900 px-6 py-3.5 text-sm font-semibold hover:bg-blue-50 transition-colors shrink-0"
          >
            Get a Proposal
            <FiArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </main>
  );
}
