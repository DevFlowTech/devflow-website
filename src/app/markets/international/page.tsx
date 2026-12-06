import type { Metadata } from "next";
import Link from "next/link";
import { FiArrowRight, FiCheck, FiGlobe, FiClock, FiCode, FiShield } from "react-icons/fi";

export const metadata: Metadata = {
  title: {
    absolute:
      "International Software & Web Development Partner in India | DevFlow",
  },
  description:
    "Work with DevFlow Technology, an Ahmedabad, India-based engineering and digital growth partner serving international businesses remotely with custom software, SaaS, web development, and technical SEO.",
  alternates: {
    canonical: "https://www.devflow.co.in/markets/international",
  },
  openGraph: {
    title:
      "International Software & Web Development Partner in India | DevFlow",
    description:
      "DevFlow is an Ahmedabad, India-based technology and digital growth company collaborating remotely with international businesses on custom software, SaaS, and web platforms.",
    url: "https://www.devflow.co.in/markets/international",
    type: "website",
  },
};

const HOW_WE_WORK = [
  {
    step: "01",
    title: "Discovery Calls",
    desc: "Structured video discovery to understand your product goals, operational bottlenecks, and technical constraints.",
  },
  {
    step: "02",
    title: "Requirement Analysis",
    desc: "We map user roles, integrations, database architecture, and search or growth requirements before writing code.",
  },
  {
    step: "03",
    title: "Project Proposals & Scope Definition",
    desc: "Clear milestone breakdown, deliverables, timeline, and transparent pricing—no hidden fees or vague estimates.",
  },
  {
    step: "04",
    title: "Remote Collaboration",
    desc: "Scheduled overlap hours (IST) for US, UK, UAE, and Australian teams, plus async updates via Slack/Email and Git.",
  },
  {
    step: "05",
    title: "Development & Delivery",
    desc: "Sprint-based engineering in Next.js, React, TypeScript, Node.js, and PostgreSQL with staging previews.",
  },
  {
    step: "06",
    title: "Ongoing Support (Where Agreed)",
    desc: "Post-launch maintenance, technical SEO, and feature iteration retainers—always with 100% client IP ownership.",
  },
];

export default function InternationalMarketPage() {
  return (
    <main className="relative min-h-screen bg-[#FAF7F3] text-slate-900 pt-32 pb-20">
      <div className="section-container max-w-5xl mx-auto space-y-16">
        {/* Hero */}
        <section className="space-y-6">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EAF0FF] border border-devflow-blue-100 text-devflow-blue text-xs font-mono uppercase tracking-wider font-semibold">
            <FiGlobe className="w-3.5 h-3.5" />
            Ahmedabad, India · International Remote Delivery
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-slate-900 leading-tight tracking-tight max-w-4xl">
            Looking for a Reliable Development Partner in India?
          </h1>
          <p className="text-lg sm:text-xl text-slate-600 max-w-3xl leading-relaxed">
            Work with DevFlow on websites, custom software, SaaS products and
            digital growth initiatives. Our team collaborates remotely with
            businesses to plan, build and improve digital solutions.
          </p>
          <div className="pt-2 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-devflow-blue text-white px-7 py-3.5 text-sm font-semibold hover:bg-devflow-blue-700 transition-colors shadow-sm"
            >
              Discuss an International Project
              <FiArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/work"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white text-slate-900 px-7 py-3.5 text-sm font-semibold hover:border-devflow-blue hover:text-devflow-blue transition-colors"
            >
              Explore Our Work
            </Link>
          </div>
        </section>

        {/* Who We Are / What We Do / Who We Serve */}
        <section className="grid md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-white border border-[#EAE5DE] space-y-3">
            <h2 className="font-display text-xl font-bold text-slate-900">
              Who We Are
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              DevFlow Technology is a software engineering and digital growth
              company based in Ahmedabad, Gujarat, India. We operate from our
              Ahmedabad studio and collaborate directly with international
              clients—no fake overseas shell offices.
            </p>
          </div>
          <div className="p-6 rounded-2xl bg-white border border-[#EAE5DE] space-y-3">
            <h2 className="font-display text-xl font-bold text-slate-900">
              What We Do
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              We build production web applications, custom business software,
              SaaS platforms, and AI automation—paired with technical SEO and
              AEO/GEO so your product is engineered to acquire customers.
            </p>
          </div>
          <div className="p-6 rounded-2xl bg-white border border-[#EAE5DE] space-y-3">
            <h2 className="font-display text-xl font-bold text-slate-900">
              Who We Serve
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Founders, SMEs, and operations teams across the US, UK, UAE,
              Australia, Canada, and Europe who want senior engineering
              accountability and clear milestone delivery.
            </p>
          </div>
        </section>

        {/* How We Work */}
        <section className="space-y-8">
          <div className="space-y-2">
            <span className="text-xs font-mono text-devflow-blue uppercase tracking-wider font-semibold">
              Remote Delivery Process
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
              How We Work With International Teams
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {HOW_WE_WORK.map((item) => (
              <div
                key={item.step}
                className="p-6 rounded-2xl bg-white border border-[#EAE5DE] space-y-2.5"
              >
                <span className="text-xs font-mono font-bold text-devflow-blue">
                  STEP {item.step}
                </span>
                <h3 className="font-display text-lg font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Remote Collaboration Expectations */}
        <section className="p-8 rounded-2xl bg-[#EAF0FF] border border-devflow-blue-100 grid md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <FiClock className="w-5 h-5 text-devflow-blue" />
            <h3 className="font-display font-bold text-slate-900">
              Time-Zone Overlap
            </h3>
            <p className="text-sm text-slate-700">
              Scheduled overlap windows from IST (UTC+5:30) for UK/EU mornings,
              UAE business hours, and US East Coast mornings.
            </p>
          </div>
          <div className="space-y-2">
            <FiCode className="w-5 h-5 text-devflow-blue" />
            <h3 className="font-display font-bold text-slate-900">
              100% IP &amp; Code Ownership
            </h3>
            <p className="text-sm text-slate-700">
              All code is committed directly to your GitHub/GitLab repository
              with full documentation and deployment runbooks.
            </p>
          </div>
          <div className="space-y-2">
            <FiShield className="w-5 h-5 text-devflow-blue" />
            <h3 className="font-display font-bold text-slate-900">
              Transparent Engagement
            </h3>
            <p className="text-sm text-slate-700">
              Fixed-milestone project scopes or monthly engineering retainers
              agreed upfront in USD, GBP, EUR, or INR.
            </p>
          </div>
        </section>

        {/* Core Services for International Clients */}
        <section className="space-y-4">
          <h2 className="font-display text-2xl font-bold text-slate-900">
            Services Available for International Clients
          </h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              { label: "Custom Software Development", href: "/services/software-development" },
              { label: "SaaS Product Engineering", href: "/services/saas-development" },
              { label: "Web Development (Next.js & React)", href: "/services/web-development" },
              { label: "Technical SEO & AEO/GEO", href: "/services/seo" },
            ].map((s) => (
              <Link
                key={s.href}
                href={s.href}
                className="flex items-center justify-between p-4 rounded-xl bg-white border border-[#EAE5DE] hover:border-devflow-blue transition-colors"
              >
                <span className="flex items-center gap-2.5 text-sm font-semibold text-slate-900">
                  <FiCheck className="w-4 h-4 text-devflow-blue" />
                  {s.label}
                </span>
                <FiArrowRight className="w-4 h-4 text-slate-400" />
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
