import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { servicesData } from "@/data/servicesData";
import {
  FiCheck,
  FiInfo,
  FiChevronRight,
  FiTrendingUp,
  FiArrowRight,
} from "react-icons/fi";
import { buildSeoTitle } from "@/lib/utils";
import InternalLinkHub from "@/components/SEO/InternalLinkHub";

interface ServicePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return Object.keys(servicesData).map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = servicesData[slug];

  if (!service) {
    return {
      title: "Service Not Found | DevFlow",
    };
  }

  return {
    title: {
      absolute: buildSeoTitle(service.title, " | DevFlow"),
    },
    description: service.metaDescription,
    keywords: service.keywords,
    alternates: {
      canonical: `https://www.devflow.co.in/services/${service.slug}`,
    },
    openGraph: {
      title: service.title,
      description: service.metaDescription,
      url: `https://www.devflow.co.in/services/${service.slug}`,
      type: "website",
    },
  };
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = servicesData[slug];

  if (!service) {
    notFound();
  }

  return (
    <main
      className={`relative min-h-screen bg-white text-slate-900 pb-20 ${
        service.heroVideo ? "" : "pt-32"
      }`}
    >
      {/* Server-rendered Service JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "@id": `https://www.devflow.co.in/services/${service.slug}#service`,
            name: service.title,
            description: service.metaDescription,
            provider: {
              "@type": "Organization",
              "@id": "https://www.devflow.co.in/#organization",
            },
            areaServed: [
              { "@type": "Country", name: "India" },
              { "@type": "City", name: "Ahmedabad" },
              { "@type": "Country", name: "United States" },
            ],
            mainEntityOfPage: {
              "@type": "WebPage",
              "@id": `https://www.devflow.co.in/services/${service.slug}`,
            },
          }),
        }}
      />

      {service.heroVideo && (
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
            <source src={service.heroVideo} type="video/mp4" />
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
              <span className="text-devflow-blue font-semibold capitalize">
                {service.slug.replace(/-/g, " ")}
              </span>
            </nav>

            <span className="inline-block px-3.5 py-1 rounded-full bg-devflow-blue-50 border border-devflow-blue-100 text-devflow-blue text-xs font-mono uppercase tracking-wider font-semibold">
              DevFlow Service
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
      )}

      <div
        className={`section-container max-w-5xl mx-auto space-y-16 ${
          service.heroVideo ? "pt-16" : ""
        }`}
      >
        {!service.heroVideo && (
          <>
            {/* Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="text-xs font-mono text-slate-500 flex flex-wrap items-center gap-2"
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
              <span className="text-devflow-blue font-medium capitalize">
                {service.slug.replace(/-/g, " ")}
              </span>
            </nav>

            {/* Hero / Service Proposition */}
            <div className="space-y-5">
              <span className="inline-block text-xs font-mono text-devflow-blue uppercase tracking-wider font-semibold">
                DevFlow Service
              </span>
              <h1 className="font-display text-3xl sm:text-5xl font-bold text-slate-900 leading-tight tracking-tight">
                {service.title}
              </h1>
              <p className="text-lg sm:text-xl text-slate-600 max-w-3xl leading-relaxed">
                {service.summary}
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-devflow-blue text-white px-6 py-3.5 text-sm font-semibold hover:bg-devflow-blue-700 transition-colors"
                >
                  {service.ctaText}
                  <FiArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/work"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white text-slate-900 px-6 py-3.5 text-sm font-semibold hover:border-devflow-blue hover:text-devflow-blue transition-colors"
                >
                  View Related Work
                </Link>
              </div>
            </div>
          </>
        )}

        {/* Key Takeaways (AEO / GEO Direct Summary) */}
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

        {/* Features & Benefits */}
        {service.features.length > 0 && (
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
        )}

        {/* In-depth service guide; page-specific sections add useful topical coverage without bloating every service template. */}
        {service.contentSections?.map((section) => (
          <section key={section.heading} className="space-y-6">
            <div className="max-w-4xl space-y-3">
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900">
                {section.heading}
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                {section.intro}
              </p>
            </div>
            <div className="space-y-6">
              {section.subsections.map((subsection) => (
                <div
                  key={subsection.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-4"
                >
                  <h3 className="text-lg sm:text-xl font-display font-bold text-slate-900">
                    {subsection.title}
                  </h3>
                  {subsection.paragraphs.map((paragraph, index) => (
                    <p
                      key={index}
                      className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-4xl"
                    >
                      {paragraph}
                    </p>
                  ))}
                  {subsection.bullets && (
                    <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base text-slate-600 leading-relaxed">
                      {subsection.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </section>
        ))}

        {/* Process */}
        {service.process.length > 0 && (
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
        )}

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
          <div className="p-6 rounded-2xl border border-slate-200 bg-slate-50/70 space-y-3">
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

          <div className="p-6 rounded-2xl border border-slate-200 bg-slate-50/70 space-y-3">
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

        {/* Expert Perspective */}
        <div className="p-6 rounded-2xl border border-slate-200 bg-white">
          <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-500 mb-2">
            Our Perspective
          </h3>
          <p className="text-base text-slate-700 italic leading-relaxed">
            &ldquo;{service.expertInsights}&rdquo;
          </p>
        </div>

        {/* Deep Long-Form Content Sections (Topical Authority + AEO/GEO) */}
        {"contentSections" in service &&
          Array.isArray((service as { contentSections?: Array<{ heading: string; intro: string; subsections: Array<{ title: string; paragraphs: string[]; bullets?: string[] }> }> }).contentSections) && (
            <div className="space-y-14 pt-4">
              {(
                service as {
                  contentSections: Array<{
                    heading: string;
                    intro: string;
                    subsections: Array<{
                      title: string;
                      paragraphs: string[];
                      bullets?: string[];
                    }>;
                  }>;
                }
              ).contentSections.map((sec) => (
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

        {/* FAQs */}
        {service.faqs.length > 0 && (
          <div className="space-y-5">
            <h2 className="text-2xl font-display font-bold text-slate-900">
              Frequently Asked Questions
            </h2>
            <div className="space-y-3">
              {service.faqs.map((faq, index) => (
                <div
                  key={index}
                  className="p-6 rounded-2xl border border-slate-200 bg-slate-50/60"
                >
                  <h3 className="text-base font-semibold text-slate-900 mb-2">
                    {faq.question}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Technologies */}
        <div className="space-y-3">
          <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-500">
            Tools &amp; Stack
          </h3>
          <div className="flex flex-wrap gap-2">
            {service.technologies.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 rounded-lg bg-slate-100 border border-slate-200 text-xs font-mono text-slate-700"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Related Case Studies */}
        {service.caseStudies.length > 0 && (
          <div className="space-y-4">
            <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-500">
              Related Work
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {service.caseStudies.map((cs, i) => (
                <Link
                  key={i}
                  href={cs.link}
                  className="p-5 rounded-2xl border border-slate-200 bg-white hover:border-devflow-blue transition-colors flex items-center justify-between group"
                >
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900 group-hover:text-devflow-blue transition-colors">
                      {cs.title}
                    </h4>
                    <p className="text-xs text-slate-600 mt-1">{cs.outcome}</p>
                  </div>
                  <FiChevronRight className="text-slate-400 group-hover:text-devflow-blue w-4 h-4 shrink-0" />
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Internal Link Cluster Hub */}
        <InternalLinkHub currentCategory="service" currentSlug={service.slug} />

        {/* Bottom CTA */}
        <div className="pt-4">
          <div className="p-8 sm:p-10 rounded-2xl bg-devflow-blue-900 text-white text-center space-y-5">
            <h2 className="font-display text-2xl sm:text-3xl font-bold">
              Ready to get started?
            </h2>
            <p className="text-sm sm:text-base text-blue-100 max-w-xl mx-auto leading-relaxed">
              Talk directly with our team about your goals, timeline, and the
              best path forward.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-devflow-blue-900 font-semibold rounded-xl text-sm hover:bg-blue-50 transition-colors"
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
