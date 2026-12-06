"use client";

import { useState } from "react";
import Link from "next/link";
import type { ServiceDetail } from "@/data/servicesData";
import InternalLinkHub from "@/components/SEO/InternalLinkHub";
import {
  FiCheck,
  FiInfo,
  FiChevronRight,
  FiChevronDown,
  FiTrendingUp,
  FiArrowRight,
} from "react-icons/fi";

interface ContentSection {
  heading: string;
  intro: string;
  subsections: Array<{
    title: string;
    paragraphs: string[];
    bullets?: string[];
  }>;
}

export default function SeoClient({ service }: { service: ServiceDetail }) {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const contentSections = (
    service as ServiceDetail & { contentSections?: ContentSection[] }
  ).contentSections;

  return (
    <main className="relative min-h-screen bg-devflow-peach text-slate-900 pb-20">
      {/* Full-Bleed Video Hero Section */}
      <section className="relative min-h-[78vh] flex items-center pt-32 pb-20 overflow-hidden border-b border-slate-200/80">
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        >
          <source src="/videos/seo-hero.mp4" type="video/mp4" />
        </video>

        {/* Clean White & Sapphire Readability Scrim */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/85 to-white/55 pointer-events-none"
          aria-hidden="true"
        />

        <div className="section-container max-w-5xl mx-auto relative z-10 space-y-6">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="text-xs font-mono text-slate-600 flex flex-wrap items-center gap-2"
          >
            <Link href="/" className="hover:text-devflow-blue transition-colors">
              Home
            </Link>
            <FiChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            <Link
              href="/services"
              className="hover:text-devflow-blue transition-colors"
            >
              Services
            </Link>
            <FiChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="text-devflow-blue font-semibold">
              SEO Services
            </span>
          </nav>

          <span className="inline-block px-3.5 py-1 rounded-full bg-devflow-blue-50 border border-devflow-blue-100 text-devflow-blue text-xs font-mono uppercase tracking-wider font-semibold">
            Ahmedabad · Technical, Local &amp; AI SEO
          </span>

          <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.5rem] font-bold text-slate-900 leading-tight tracking-tight max-w-3xl">
            {service.title}
          </h1>

          <p className="text-lg sm:text-xl text-slate-700 max-w-2xl leading-relaxed">
            {service.summary}
          </p>

          <div className="pt-2 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-slate-900 text-white px-7 py-3.5 text-sm font-semibold shadow-lg hover:bg-slate-800 transition-colors"
            >
              {service.ctaText}
              <FiArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/work"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white/90 text-slate-900 px-7 py-3.5 text-sm font-semibold hover:border-devflow-blue hover:text-devflow-blue transition-colors"
            >
              Explore Our Work
            </Link>
          </div>
        </div>
      </section>

      {/* Deep SEO / AEO / GEO Content */}
      <div className="section-container max-w-5xl mx-auto space-y-16 pt-16">
        {/* Key Takeaways */}
        <div className="p-6 sm:p-8 rounded-2xl border border-devflow-blue-200 bg-devflow-blue-50/50">
          <h2 className="text-xs font-mono text-devflow-blue uppercase tracking-wider font-semibold mb-4 flex items-center gap-2">
            <FiInfo className="w-4 h-4" aria-hidden="true" />
            Key Takeaways
          </h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {service.keyTakeaways.map((item, index) => (
              <li
                key={index}
                className="flex gap-3 text-sm text-slate-700 leading-relaxed"
              >
                <FiCheck
                  className="w-4 h-4 text-devflow-blue shrink-0 mt-1"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Definition & Challenges */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-6 space-y-3">
            <h2 className="text-2xl font-display font-bold text-slate-900">
              What This Delivers
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              {service.definition}
            </p>
          </div>

          <div className="md:col-span-6 space-y-3">
            <h2 className="text-2xl font-display font-bold text-slate-900">
              Problems We Solve
            </h2>
            <div className="space-y-3">
              {service.challenges.map((c, i) => (
                <div
                  key={i}
                  className="p-4 bg-slate-50 border border-slate-200 rounded-xl text-sm"
                >
                  <strong className="block text-slate-900 mb-1">
                    {c.issue}
                  </strong>
                  <span className="text-slate-600">{c.solution}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Core Deliverables */}
        <div className="space-y-6">
          <h2 className="text-2xl font-display font-bold text-slate-900">
            Core Deliverables
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {service.features.map((feat, i) => (
              <div
                key={i}
                className="p-6 rounded-2xl border border-slate-200 bg-white"
              >
                <h3 className="font-display text-lg font-bold text-slate-900">
                  {feat.name}
                </h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                  {feat.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Process */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h2 className="text-2xl font-display font-bold text-slate-900">
              How We Execute
            </h2>
            <span className="text-xs font-mono text-devflow-blue font-semibold">
              Typical timeline: {service.timeline}
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {service.process.map((step) => (
              <div
                key={step.step}
                className="p-5 rounded-2xl border border-slate-200 bg-slate-50"
              >
                <span className="text-xs font-mono font-semibold text-devflow-blue">
                  Step {step.step}
                </span>
                <h3 className="font-display text-base font-bold text-slate-900 mt-1.5">
                  {step.title}
                </h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Comparison Table */}
        {service.comparisonTable && service.comparisonTable.rows.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-2xl font-display font-bold text-slate-900 flex items-center gap-2">
              <FiTrendingUp
                className="w-5 h-5 text-devflow-blue"
                aria-hidden="true"
              />
              How It Compares
            </h2>
            <div className="overflow-x-auto rounded-2xl border border-slate-200">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 border-b border-slate-200">
                  <tr>
                    {service.comparisonTable.headers.map((header) => (
                      <th
                        key={header}
                        className="px-5 py-3.5 font-semibold text-slate-900"
                      >
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  {service.comparisonTable.rows.map((row, idx) => (
                    <tr key={idx}>
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className={`px-5 py-3.5 ${
                            cIdx === 0
                              ? "font-medium text-slate-900"
                              : "text-slate-600"
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Cost Factors & Checklist */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl border border-devflow-peach-200 bg-devflow-peach space-y-3">
            <h3 className="text-sm font-mono font-semibold uppercase tracking-wider text-devflow-blue">
              What Affects Pricing
            </h3>
            <p className="text-sm text-slate-600">{service.pricingPhilosophy}</p>
            <ul className="space-y-2 text-sm text-slate-700 pt-1">
              {service.costFactors.map((item, index) => (
                <li key={index} className="flex gap-2">
                  <span className="text-devflow-blue font-bold">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-6 rounded-2xl border border-devflow-peach-200 bg-devflow-peach space-y-3">
            <h3 className="text-sm font-mono font-semibold uppercase tracking-wider text-devflow-blue">
              Readiness Checklist
            </h3>
            <ul className="space-y-2 text-sm text-slate-700 pt-1">
              {service.checklist.map((item, index) => (
                <li key={index} className="flex gap-2">
                  <FiCheck
                    className="w-4 h-4 text-devflow-blue shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Deep Long-Form Content Sections */}
        {contentSections && contentSections.length > 0 && (
          <div className="space-y-14 pt-4">
            {contentSections.map((sec) => (
              <section key={sec.heading} className="space-y-6">
                <div className="space-y-3">
                  <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900">
                    {sec.heading}
                  </h2>
                  <p className="text-base text-slate-600 leading-relaxed">
                    {sec.intro}
                  </p>
                </div>
                <div className="space-y-6">
                  {sec.subsections.map((sub) => (
                    <div
                      key={sub.title}
                      className="p-6 sm:p-8 rounded-2xl border border-slate-200 bg-slate-50/60 space-y-4"
                    >
                      <h3 className="font-display text-xl font-bold text-slate-900">
                        {sub.title}
                      </h3>
                      {sub.paragraphs.map((p, idx) => (
                        <p
                          key={idx}
                          className="text-sm sm:text-base text-slate-600 leading-relaxed"
                        >
                          {p}
                        </p>
                      ))}
                      {sub.bullets && sub.bullets.length > 0 && (
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                          {sub.bullets.map((b) => (
                            <li
                              key={b}
                              className="flex items-start gap-2 text-sm text-slate-700"
                            >
                              <FiCheck
                                className="w-4 h-4 text-devflow-blue shrink-0 mt-1"
                                aria-hidden="true"
                              />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}

        {/* FAQs Accordion */}
        {service.faqs.length > 0 && (
          <div className="space-y-5">
            <h2 className="text-2xl font-display font-bold text-slate-900">
              Frequently Asked Questions
            </h2>
            <div className="space-y-3">
              {service.faqs.map((faq, index) => {
                const isOpen = openFaqIdx === index;
                return (
                  <div
                    key={index}
                    className={`rounded-2xl border transition-colors overflow-hidden ${
                      isOpen
                        ? "bg-[#dbeafe]/60 border-devflow-blue-200"
                        : "bg-white border-slate-200"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? null : index)}
                      aria-expanded={isOpen}
                      className="w-full px-6 py-4 text-left flex items-center justify-between gap-4"
                    >
                      <span className="font-display text-base font-bold text-slate-900">
                        {faq.question}
                      </span>
                      <FiChevronDown
                        className={`w-5 h-5 text-slate-700 shrink-0 transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-devflow-blue" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 text-sm text-slate-700 leading-relaxed">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Internal Link Cluster Hub */}
        <InternalLinkHub currentCategory="service" currentSlug={service.slug} />

        {/* Bottom CTA */}
        <div className="pt-4">
          <div className="p-8 sm:p-10 rounded-3xl bg-devflow-blue-900 text-white text-center space-y-5">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Ready to grow your organic &amp; AI search traffic?
            </h2>
            <p className="text-sm sm:text-base text-white/90 max-w-xl mx-auto leading-relaxed">
              Talk directly with our Ahmedabad SEO &amp; engineering team about
              your rankings, technical health, and growth goals.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-slate-900 font-semibold rounded-full text-sm hover:bg-blue-50 transition-colors"
            >
              {service.ctaText}
              <FiArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
