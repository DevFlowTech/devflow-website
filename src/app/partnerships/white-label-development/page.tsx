import type { Metadata } from "next";
import Link from "next/link";
import { FiArrowRight, FiCheck, FiChevronRight, FiLock, FiShield } from "react-icons/fi";
import PartnershipEnquiryForm from "./PartnershipEnquiryForm";

export const metadata: Metadata = {
  title: {
    absolute:
      "White Label Development Partner | Software Development Outsourcing – DevFlow",
  },
  description:
    "Looking for a white-label development partner in India? DevFlow helps agencies deliver websites, custom software, SaaS and technical solutions under their own brand.",
  alternates: {
    canonical: "https://www.devflow.co.in/partnerships/white-label-development",
  },
  openGraph: {
    title:
      "White Label Development Partner | Software Development Outsourcing – DevFlow",
    description:
      "Expand your agency's capabilities without expanding your internal engineering team. Your Brand. Our Engineering. One Stronger Partnership.",
    url: "https://www.devflow.co.in/partnerships/white-label-development",
    type: "website",
  },
};

const WORKFLOW = [
  {
    step: "01",
    title: "You Acquire the Client",
    desc: "Your agency or consultancy manages business development and owns the client relationship.",
  },
  {
    step: "02",
    title: "We Understand the Requirements",
    desc: "DevFlow reviews the scope, technical requirements, timelines, and delivery expectations.",
  },
  {
    step: "03",
    title: "We Plan and Build",
    desc: "Our team handles architecture, design, development, testing, and technical implementation.",
  },
  {
    step: "04",
    title: "You Deliver Under Your Brand",
    desc: "Agreed deliverables are provided for your client-facing delivery under the partnership arrangement.",
  },
  {
    step: "05",
    title: "We Support the Project",
    desc: "Ongoing maintenance, improvements, and technical support can be arranged through a separate agreement.",
  },
];

const PARTNER_SERVICES = [
  { label: "Website Development", href: "/services/web-development" },
  { label: "E-Commerce Development", href: "/services/ecommerce-development" },
  { label: "Custom Software Development", href: "/services/software-development" },
  { label: "SaaS Development", href: "/services/saas-development" },
  { label: "ERP & CRM Development", href: "/services/erp-crm-development" },
  { label: "AI Application Development", href: "/services/ai-automation" },
  { label: "Technical SEO Implementation", href: "/services/seo" },
  { label: "API & Backend Development", href: "/services/software-development" },
  { label: "Website Maintenance & Support", href: "/maintenance" },
];

const FAQS = [
  {
    q: "What is white-label software development?",
    a: "White-label software development means DevFlow handles the technical engineering behind the scenes while your agency presents and delivers the final product under your own brand.",
  },
  {
    q: "Can I sell your development services under my agency's brand?",
    a: "Yes. Under a signed partnership agreement, you manage the client relationship and brand identity while DevFlow executes the technical build.",
  },
  {
    q: "Will DevFlow communicate directly with my clients?",
    a: "Only if you explicitly request it—for example, joining a scoping call as your technical architect. Otherwise, all communication stays strictly between DevFlow and your team.",
  },
  {
    q: "How do you handle confidentiality and IP ownership?",
    a: "We sign mutual NDAs before project scoping. Intellectual property and source code ownership are transferred according to the signed partnership agreement.",
  },
  {
    q: "Do you work with international agencies?",
    a: "Yes. Based in Ahmedabad, India, we collaborate remotely with agencies and consultancies across the US, UK, Canada, Australia, UAE, Nigeria, and Europe.",
  },
  {
    q: "Can I partner with DevFlow if I am an independent consultant?",
    a: "Yes. Independent consultants and fractional CTOs partner with us when they need dependable full-stack engineering capacity for client engagements.",
  },
];

export default function WhiteLabelPartnershipPage() {
  return (
    <main className="min-h-screen bg-[#FAF7F3] text-slate-900 pt-32 pb-20">
      <div className="section-container max-w-5xl mx-auto space-y-16">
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
            href="/partnerships"
            className="hover:text-devflow-blue transition-colors"
          >
            Partnerships
          </Link>
          <FiChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          <span className="text-devflow-blue font-semibold">
            White-Label Development
          </span>
        </nav>

        {/* Section 01: Hero */}
        <section className="space-y-6">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#EAF0FF] border border-devflow-blue-100 text-devflow-blue text-xs font-mono uppercase tracking-wider font-semibold">
            WHITE-LABEL DEVELOPMENT · GLOBAL PARTNERSHIPS
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-slate-900 leading-tight tracking-tight max-w-4xl">
            Your Brand. Our Engineering. Let&apos;s Build Together.
          </h1>
          <p className="text-lg sm:text-xl text-slate-600 max-w-3xl leading-relaxed">
            Expand your agency&apos;s capabilities without expanding your
            internal engineering team. DevFlow partners with digital agencies,
            web design studios, consultancies, and technology businesses to
            deliver websites, custom software, SaaS platforms, and technical
            solutions under their own brand.
          </p>
          <div className="pt-2 flex flex-wrap gap-3">
            <a
              href="#partner-enquiry"
              className="inline-flex items-center gap-2 rounded-full bg-devflow-blue text-white px-7 py-3.5 text-sm font-semibold hover:bg-devflow-blue-700 transition-colors shadow-sm"
            >
              Become a Partner
              <FiArrowRight className="w-4 h-4" />
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white text-slate-900 px-7 py-3.5 text-sm font-semibold hover:border-devflow-blue hover:text-devflow-blue transition-colors"
            >
              Discuss a Partnership
            </Link>
          </div>
        </section>

        {/* Section 02: The Opportunity */}
        <section className="p-8 rounded-2xl bg-white border border-[#EAE5DE] space-y-3">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Deliver More Services Without Building Every Capability In-House.
          </h2>
          <p className="text-slate-600 leading-relaxed">
            Winning projects is only one part of running an agency. Hiring
            developers for every new project increases overhead and limits
            flexibility. With DevFlow as your white-label development partner,
            you can expand your service portfolio and take on technical projects
            without immediately building an internal engineering department.
          </p>
        </section>

        {/* Section 03: Workflow */}
        <section className="space-y-6">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            A Seamless Extension of Your Existing Team.
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {WORKFLOW.map((item) => (
              <div
                key={item.step}
                className="p-6 rounded-2xl bg-white border border-[#EAE5DE] space-y-2"
              >
                <span className="text-xs font-mono font-bold text-devflow-blue">
                  {item.step}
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

        {/* Section 04: Services Available to Partners */}
        <section className="space-y-6">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Expand Your Agency&apos;s Technical Capabilities.
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {PARTNER_SERVICES.map((s) => (
              <Link
                key={s.label}
                href={s.href}
                className="flex items-center justify-between p-4 rounded-xl bg-white border border-[#EAE5DE] hover:border-devflow-blue transition-colors"
              >
                <span className="flex items-center gap-2.5 text-sm font-semibold text-slate-900">
                  <FiCheck className="w-4 h-4 text-devflow-blue shrink-0" />
                  {s.label}
                </span>
                <FiArrowRight className="w-4 h-4 text-slate-400" />
              </Link>
            ))}
          </div>
        </section>

        {/* Section 08: Confidentiality & Client Protection */}
        <section className="grid md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-[#EAF0FF] border border-devflow-blue-100 space-y-3">
            <FiLock className="w-6 h-6 text-devflow-blue" />
            <h2 className="font-display text-xl font-bold text-slate-900">
              NDA &amp; Client Relationship Protection
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed">
              We sign mutual NDAs and follow strict access controls. White-label
              visibility and direct client communication follow the exact
              agreement established with each partner.
            </p>
          </div>
          <div className="p-6 rounded-2xl bg-[#EAF0FF] border border-devflow-blue-100 space-y-3">
            <FiShield className="w-6 h-6 text-devflow-blue" />
            <h2 className="font-display text-xl font-bold text-slate-900">
              Global Remote Collaboration from India
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed">
              Based in Ahmedabad, India, DevFlow supports agencies across the
              US, UK, Canada, Australia, UAE, Nigeria, and Europe through
              structured milestones and scheduled overlap hours.
            </p>
          </div>
        </section>

        {/* Section 10: FAQ */}
        <section className="space-y-6">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Partnership Frequently Asked Questions
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {FAQS.map((faq) => (
              <div
                key={faq.q}
                className="p-6 rounded-2xl bg-white border border-[#EAE5DE] space-y-2"
              >
                <h3 className="font-display text-base font-bold text-slate-900">
                  {faq.q}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 11 & 5: Partnership Enquiry Form */}
        <section id="partner-enquiry" className="space-y-6 scroll-mt-28">
          <div className="space-y-2">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
              Let&apos;s Build a Partnership That Helps Both Businesses Grow.
            </h2>
            <p className="text-slate-600">
              Have clients who need reliable development capabilities? Apply
              below to explore how DevFlow can become the technical delivery
              partner behind your agency.
            </p>
          </div>
          <PartnershipEnquiryForm />
        </section>
      </div>
    </main>
  );
}
