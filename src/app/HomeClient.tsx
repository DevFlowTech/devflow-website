"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import HeroSection from "@/components/sections/HeroSection";
import { projects } from "@/data/projectData";
import { blogPosts } from "@/data/blogData";
import {
  FiArrowRight,
  FiArrowUpRight,
  FiCheckCircle,
  FiChevronDown,
  FiCheck,
  FiCode,
  FiTrendingUp,
  FiZap,
  FiLinkedin,
  FiGithub,
  FiGlobe,
  FiMapPin,
  FiSearch,
  FiShield,
} from "react-icons/fi";

const stripItems = [
  "Web Development",
  "Custom Software & SaaS",
  "Digital Marketing",
  "Technical & Local SEO",
  "AEO & GEO",
  "Conversion Optimization",
];

const buildServicesList = [
  {
    label: "Website Design and Development",
    href: "/services/web-development",
  },
  {
    label: "Custom Web Application Development",
    href: "/services/web-application-development",
  },
  { label: "E-Commerce Development", href: "/services/ecommerce-development" },
  { label: "SaaS Product Development", href: "/services/saas-development" },
  { label: "ERP and CRM Development", href: "/services/erp-crm-development" },
  {
    label: "AI Agents and Business Automation",
    href: "/services/ai-automation",
  },
];

const growServicesList = [
  { label: "Search Engine Optimization", href: "/services/seo" },
  { label: "Technical SEO", href: "/services/seo" },
  { label: "Local SEO", href: "/locations/ahmedabad" },
  { label: "Answer Engine Optimization", href: "/services/geo-aeo" },
  { label: "Generative Engine Optimization", href: "/services/geo-aeo" },
  { label: "Performance Marketing", href: "/services/performance-marketing" },
  { label: "Content Marketing", href: "/services/digital-marketing" },
  {
    label: "Conversion Rate Optimization",
    href: "/services/conversion-optimization",
  },
];

const digitalMarketingItems = [
  {
    num: "01",
    title: "Search Engine Optimization (SEO)",
    desc: "Improve your website's organic search visibility through technical SEO, on-page optimization, content strategy, keyword research and quality-focused authority building.",
  },
  {
    num: "02",
    title: "Local SEO",
    desc: "Help customers in Ahmedabad discover your business through local search optimization, Google Business Profile improvements, location relevance and consistent business information.",
  },
  {
    num: "03",
    title: "Performance Marketing",
    desc: "Reach targeted audiences through paid advertising campaigns, campaign optimization and conversion tracking tailored to the platforms your buyers actually use.",
  },
  {
    num: "04",
    title: "Content Marketing",
    desc: "Create useful content that answers customer questions, builds topical authority and supports your sales process.",
  },
  {
    num: "05",
    title: "AEO and GEO",
    desc: "Structure your digital presence so that search engines and AI-powered discovery systems can understand your business, services and expertise.",
  },
  {
    num: "06",
    title: "Conversion Rate Optimization",
    desc: "Identify friction in the customer journey and improve landing pages, website experiences and conversion paths.",
  },
];

const webBuildItems = [
  {
    title: "Business Websites",
    desc: "Professional websites designed to communicate your brand, explain your services and generate enquiries.",
    href: "/services/web-development",
  },
  {
    title: "E-Commerce Websites",
    desc: "Online stores with structured product experiences, streamlined checkout journeys and scalable architecture.",
    href: "/services/ecommerce-development",
  },
  {
    title: "Custom Web Applications",
    desc: "Business applications designed around specific workflows, users and operational requirements.",
    href: "/services/web-application-development",
  },
  {
    title: "SaaS Platforms",
    desc: "Scalable software products with carefully planned user experiences, application architecture and business logic.",
    href: "/services/saas-development",
  },
  {
    title: "ERP and CRM Systems",
    desc: "Custom business systems that help organize operations, manage customer relationships and improve workflow visibility.",
    href: "/services/erp-crm-development",
  },
  {
    title: "AI-Powered Applications",
    desc: "Intelligent applications and automation workflows designed to solve practical business problems.",
    href: "/services/ai-automation",
  },
];

const devApproachSteps = [
  "Business and technical discovery.",
  "Information architecture and UX planning.",
  "Interface design.",
  "Frontend and backend engineering.",
  "Testing and optimization.",
  "Deployment and ongoing improvements.",
];

const searchVisibilityCards = [
  {
    tag: "SEO",
    title: "Search Engine Optimization (SEO)",
    desc: "Build a stronger organic presence through technical improvements, relevant content, keyword targeting, internal linking and website optimization.",
    href: "/services/seo",
  },
  {
    tag: "AEO",
    title: "Answer Engine Optimization (AEO)",
    desc: "Make your content easier to understand and extract when search systems respond to specific user questions.",
    href: "/services/geo-aeo",
  },
  {
    tag: "GEO",
    title: "Generative Engine Optimization (GEO)",
    desc: "Develop clear, useful and authoritative content that gives AI-powered discovery systems reliable information about your business and expertise.",
    href: "/services/geo-aeo",
  },
  {
    tag: "AI SEO",
    title: "AI SEO",
    desc: "Prepare your website's content, technical structure and entity information for evolving search experiences.",
    href: "/services/geo-aeo",
  },
];

const industriesList = [
  {
    name: "Healthcare",
    desc: "Websites, appointment experiences, patient communication and digital visibility for healthcare providers.",
    href: "/industries/healthcare",
  },
  {
    name: "Manufacturing",
    desc: "Business websites, product catalogues, lead generation and custom operational software.",
    href: "/industries/manufacturing",
  },
  {
    name: "E-Commerce",
    desc: "Online storefronts, shopping experiences, search visibility and conversion improvements.",
    href: "/services/ecommerce-development",
  },
  {
    name: "SaaS and Technology",
    desc: "Product websites, SaaS engineering, web applications and growth-focused digital experiences.",
    href: "/industries/startups",
  },
  {
    name: "Logistics and Distribution",
    desc: "Business websites, customer portals, operational applications and process automation.",
    href: "/industries/logistics",
  },
  {
    name: "Professional Services",
    desc: "Brand websites, local SEO, service landing pages and qualified lead generation.",
    href: "/industries/professional-services",
  },
];

const processSteps = [
  {
    num: "01",
    title: "Discover",
    desc: "Understand your business, audience, challenges and objectives.",
  },
  {
    num: "02",
    title: "Strategize",
    desc: "Define the project scope, technical requirements, marketing priorities and success metrics.",
  },
  {
    num: "03",
    title: "Design and Build",
    desc: "Create the experience, engineer the solution and implement the agreed strategy.",
  },
  {
    num: "04",
    title: "Launch",
    desc: "Test, deploy and prepare the solution for real-world use.",
  },
  {
    num: "05",
    title: "Improve",
    desc: "Measure performance, identify opportunities and make continuous improvements.",
  },
];

const differentiators = [
  {
    title: "Engineering and Marketing Under One Roof",
    desc: "Your website, technical SEO and digital marketing strategy can work together instead of being handled by disconnected teams.",
  },
  {
    title: "Solutions Built Around Your Business",
    desc: "We consider your audience, workflows and business requirements before recommending technologies or strategies.",
  },
  {
    title: "Technical Understanding of Search",
    desc: "Our development background helps us approach website performance, rendering, structured data and technical SEO as connected disciplines.",
  },
  {
    title: "Clear Communication",
    desc: "We believe in transparent project scopes, realistic expectations and clear communication throughout the engagement.",
  },
  {
    title: "Long-Term Thinking",
    desc: "We focus on solutions that can evolve as your business, customers and digital requirements change.",
  },
];

const foundersData = [
  {
    name: "Prince Gajjar",
    role: "Founder & Chief Executive Officer",
    focus: "Product Strategy · Client Growth · AI & Search Positioning",
    image: "/prince.jpg",
    bio: "Software architect and CEO leading product strategy, enterprise client delivery, AI systems implementation, and commercial growth alignment—ensuring every technical build connects directly to search visibility and business outcomes.",
    domains: [
      "Product & Growth Strategy",
      "AI Systems Architecture",
      "Enterprise SaaS",
      "SEO / AEO / GEO Positioning",
    ],
    linkedin: "https://www.linkedin.com/in/prince-gajjar/",
    github: "https://github.com/princegajjar",
    portfolio: "https://prince.devflow.co.in/",
  },
  {
    name: "Bhavin Rajput",
    role: "Co-Founder & Chief Technology Officer",
    focus: "Systems Architecture · Cloud Infrastructure · Engineering Quality",
    image: "/bhavin.jpg",
    bio: "Senior technical architect specializing in high-throughput backends, database optimization, cloud infrastructure (AWS/GCP), security compliance, and AI integration—overseeing code quality and performance across every release.",
    domains: [
      "Distributed Systems",
      "Database Optimization",
      "Cloud Infrastructure (AWS/GCP)",
      "Security & Compliance",
    ],
    linkedin: "https://www.linkedin.com/in/bhavin-rajput/",
    github: "https://github.com/bhavinrajput",
    portfolio: "https://rajputbhavin.engineer/",
  },
];

const insightCategories = [
  { label: "Website Development", href: "/blog/category/web-development" },
  { label: "SEO and Technical SEO", href: "/services/seo" },
  { label: "Local SEO", href: "/locations/ahmedabad" },
  { label: "AEO and GEO", href: "/services/geo-aeo" },
  { label: "Digital Marketing", href: "/services/digital-marketing" },
  { label: "AI and Automation", href: "/blog/category/ai-machine-learning" },
  { label: "Business Technology", href: "/blog/category/enterprise-software" },
];

const homeFaqs = [
  {
    q: "Which is the best digital marketing agency in Ahmedabad?",
    a: "The right digital marketing agency depends on your business goals, industry, budget and the services you need. Compare agencies based on their strategy, relevant experience, communication, deliverables and verified results. DevFlow provides digital marketing, SEO and development services for businesses looking to improve their online presence.",
  },
  {
    q: "What services does a digital marketing agency provide?",
    a: "A digital marketing agency may provide SEO, local SEO, content marketing, paid advertising, social media marketing, conversion optimization and analytics. The right combination depends on your audience and business objectives.",
  },
  {
    q: "How much does digital marketing cost in Ahmedabad?",
    a: "Digital marketing costs depend on the services included, campaign scope, competition, content requirements and advertising budget. A proper proposal should explain the deliverables, management fees and any separate advertising costs.",
  },
  {
    q: "How do I choose a web development company in Ahmedabad?",
    a: "Review the company's previous work, technical capabilities, communication process, project scope, security practices, maintenance options and ability to understand your business requirements.",
  },
  {
    q: "How much does website development cost in Ahmedabad?",
    a: "Website development costs vary according to design complexity, number of pages, custom functionality, integrations and ongoing support requirements. Request a project-specific estimate rather than relying on a generic price.",
  },
  {
    q: "How long does it take to develop a business website?",
    a: "The timeline depends on project scope, content readiness, design complexity, integrations and feedback cycles. A standard business website generally requires less work than a custom web application or e-commerce platform.",
  },
  {
    q: "What is the difference between SEO, AEO and GEO?",
    a: "SEO focuses on improving visibility in search engines. AEO focuses on making content useful and accessible for answer-based search experiences. GEO focuses on improving how useful and credible content can be discovered and referenced by generative AI systems.",
  },
  {
    q: "Can SEO and web development be handled by the same agency?",
    a: "Yes. An agency with both development and SEO capabilities can coordinate technical implementation, website structure, content optimization and search visibility under one strategy.",
  },
  {
    q: "Does DevFlow work with businesses outside Ahmedabad?",
    a: "Yes. While DevFlow is based in Ahmedabad, Gujarat, we work with businesses across India and internationally through structured remote collaboration, regular video check-ins, shared project milestones and direct founder involvement.",
  },
  {
    q: "How can I get started with DevFlow?",
    a: "Start by sharing your business, project requirements and objectives through our contact form. Our team can review the requirements and discuss a suitable approach and project scope.",
  },
];

export default function HomeClient() {
  const [activeMarketingIndex, setActiveMarketingIndex] = useState(3);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const featuredWork = projects.slice(0, 3);
  const latestInsights = blogPosts.slice(0, 3);

  return (
    <div className="bg-devflow-peach text-slate-900">
      {/* SECTION 01: Atmospheric Sky & Sapphire Hero */}
      <HeroSection />

      {/* Capabilities Strip */}
      <section className="py-9 bg-white border-b border-slate-100">
        <div className="section-container text-center space-y-4">
          <p className="text-xs font-mono uppercase tracking-wider text-slate-500">
            Integrated Development &amp; Digital Growth Capabilities
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-9 gap-y-3">
            {stripItems.map((item) => (
              <span
                key={item}
                className="font-display text-sm sm:text-base font-semibold text-slate-700 tracking-tight"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 02: Introduction / Brand Positioning + 3 Folder Cards */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="inline-block px-3.5 py-1 rounded-full bg-devflow-blue-50 border border-devflow-blue-100 text-devflow-blue text-[11px] font-mono font-semibold uppercase tracking-wider">
              More Than Just an Agency
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-slate-900 tracking-tight leading-tight">
              Your Digital Growth Partner for Development, Marketing and
              Everything Between.
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
              Growing a business online takes more than just a website or a
              marketing campaign. You need a digital foundation that works, a
              strategy that reaches the right audience and experiences that turn
              visitors into customers.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed max-w-2xl mx-auto">
              DevFlow brings web development, custom software engineering,
              search engine optimization and digital marketing together to help
              businesses move forward—whether you&apos;re launching a new
              website, improving search visibility or building software around
              your operations.
            </p>
          </div>

          {/* Wavy Process Timeline (Desktop — Pure Editorial, No Boxes) */}
          <div className="hidden lg:block relative max-w-5xl mx-auto h-[440px] pt-4">
            <svg
              viewBox="0 0 1000 300"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="absolute inset-x-0 top-10 w-full h-auto overflow-visible pointer-events-none"
              aria-hidden="true"
            >
              <defs>
                <filter
                  id="waveGlow"
                  x="-10%"
                  y="-20%"
                  width="120%"
                  height="140%"
                >
                  <feDropShadow
                    dx="0"
                    dy="10"
                    stdDeviation="8"
                    floodColor="#0225dc"
                    floodOpacity="0.18"
                  />
                </filter>
              </defs>
              {/* Soft shadow curve underneath */}
              <path
                d="M 20 205 C 160 255, 290 240, 380 145 C 460 60, 560 60, 640 155 C 710 235, 790 225, 860 140 C 905 85, 950 95, 985 115"
                stroke="#0225dc"
                strokeOpacity="0.08"
                strokeWidth="4"
                strokeLinecap="round"
                transform="translate(0, 14)"
              />
              {/* Primary Sapphire Wave */}
              <path
                d="M 20 205 C 160 255, 290 240, 380 145 C 460 60, 560 60, 640 155 C 710 235, 790 225, 860 140 C 905 85, 950 95, 985 115"
                stroke="#0225dc"
                strokeWidth="3"
                strokeLinecap="round"
                filter="url(#waveGlow)"
              />
            </svg>

            {/* Step 1: Build Better (Text above, node on trough) */}
            <Link
              href="/services/web-development"
              className="group absolute left-[2%] top-0 w-[260px]"
            >
              <div className="relative">
                <span
                  aria-hidden="true"
                  className="pointer-events-none select-none font-display text-7xl font-bold text-[#EAE5DE] absolute -top-5 -right-8 z-0 leading-none"
                >
                  1
                </span>
                <h3 className="relative z-10 font-display text-xl font-bold text-slate-900 group-hover:text-devflow-blue transition-colors">
                  Build Better
                </h3>
                <p className="relative z-10 text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
                  Websites, web applications, custom software and AI-powered
                  solutions built around your business.
                </p>
              </div>
              <div className="mt-10 ml-16 w-14 h-14 rounded-2xl rotate-45 bg-white border border-[#EAE5DE] shadow-lg flex items-center justify-center group-hover:border-devflow-blue group-hover:scale-105 transition-all">
                <FiCode className="w-6 h-6 text-devflow-blue -rotate-45" />
              </div>
            </Link>

            {/* Step 2: Reach More (Node on crest, text cleanly below wave) */}
            <Link
              href="/services/geo-aeo"
              className="group absolute left-[38%] top-[74px] w-[260px]"
            >
              <div className="ml-16 mb-24 w-14 h-14 rounded-2xl rotate-45 bg-white border border-[#EAE5DE] shadow-lg flex items-center justify-center group-hover:border-devflow-blue group-hover:scale-105 transition-all">
                <FiTrendingUp className="w-6 h-6 text-devflow-blue -rotate-45" />
              </div>
              <div className="relative">
                <span
                  aria-hidden="true"
                  className="pointer-events-none select-none font-display text-7xl font-bold text-[#EAE5DE] absolute -top-5 -right-8 z-0 leading-none"
                >
                  2
                </span>
                <h3 className="relative z-10 font-display text-xl font-bold text-slate-900 group-hover:text-devflow-blue transition-colors">
                  Reach More
                </h3>
                <p className="relative z-10 text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
                  SEO, content marketing, AEO, GEO and digital visibility so
                  customers find you first.
                </p>
              </div>
            </Link>

            {/* Step 3: Convert Better (Node on right rise, text cleanly below wave) */}
            <Link
              href="/services/conversion-optimization"
              className="group absolute right-[2%] top-[106px] w-[250px]"
            >
              <div className="ml-16 mb-28 w-14 h-14 rounded-2xl rotate-45 bg-white border border-[#EAE5DE] shadow-lg flex items-center justify-center group-hover:border-devflow-blue group-hover:scale-105 transition-all">
                <FiZap className="w-6 h-6 text-devflow-blue -rotate-45" />
              </div>
              <div className="relative">
                <span
                  aria-hidden="true"
                  className="pointer-events-none select-none font-display text-7xl font-bold text-[#EAE5DE] absolute -top-5 -right-8 z-0 leading-none"
                >
                  3
                </span>
                <h3 className="relative z-10 font-display text-xl font-bold text-slate-900 group-hover:text-devflow-blue transition-colors">
                  Convert Better
                </h3>
                <p className="relative z-10 text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
                  Performance optimization, conversion strategy and marketing
                  automation that turn visits into enquiries.
                </p>
              </div>
            </Link>
          </div>

          {/* Mobile / Tablet Fallback */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:hidden">
            {[
              {
                num: "1",
                title: "Build Better",
                desc: "Websites, web applications, custom software and AI-powered solutions built around your business.",
                href: "/services/web-development",
                icon: <FiCode className="w-5 h-5 text-devflow-blue" />,
              },
              {
                num: "2",
                title: "Reach More",
                desc: "SEO, content marketing, AEO, GEO and digital visibility so customers find you first.",
                href: "/services/geo-aeo",
                icon: <FiTrendingUp className="w-5 h-5 text-devflow-blue" />,
              },
              {
                num: "3",
                title: "Convert Better",
                desc: "Performance optimization, conversion strategy and marketing automation that turn visits into enquiries.",
                href: "/services/conversion-optimization",
                icon: <FiZap className="w-5 h-5 text-devflow-blue" />,
              },
            ].map((step) => (
              <Link
                key={step.num}
                href={step.href}
                className="relative p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3 hover:border-devflow-blue transition-colors"
              >
                <span
                  aria-hidden="true"
                  className="font-display text-5xl font-bold text-slate-200/80 absolute top-4 right-5 leading-none"
                >
                  {step.num}
                </span>
                <div className="w-11 h-11 rounded-xl bg-devflow-blue-50 flex items-center justify-center">
                  {step.icon}
                </div>
                <h3 className="font-display text-lg font-bold text-slate-900">
                  {step.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {step.desc}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 03: WHAT WE DO — Orbital Editorial Layout */}
      <section className="relative py-20 lg:py-28 bg-[#FAF7F3] border-y border-[#EAE5DE] overflow-hidden">
        <div className="section-container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Editorial Column */}
            <div className="lg:col-span-6 space-y-6">
              <span className="inline-block px-3.5 py-1 rounded-full bg-[#FFEAD5]/70 border border-[#F5D0A9]/60 text-slate-800 text-[11px] font-mono font-semibold uppercase tracking-wider">
                What We Do · Build + Grow
              </span>

              <h2 className="font-display text-3xl sm:text-5xl font-bold text-slate-900 tracking-tight leading-[1.1]">
                Everything Your Business Needs to Build, Reach and Grow Online.
              </h2>

              <p className="text-base text-slate-600 leading-relaxed max-w-xl">
                We combine technical engineering with practical digital
                marketing strategies—bringing websites, custom software, SEO,
                and AI search visibility together under one team.
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  href="/services/web-development"
                  className="inline-flex items-center gap-2 rounded-xl bg-devflow-blue text-white px-6 py-3.5 text-sm font-semibold hover:bg-devflow-blue-700 transition-colors shadow-sm"
                >
                  Explore Development
                  <FiArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/services/seo"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#EAE5DE] bg-white text-slate-900 px-6 py-3.5 text-sm font-semibold hover:border-devflow-blue hover:text-devflow-blue transition-colors"
                >
                  Explore Marketing
                </Link>
              </div>

              {/* Floating Capability Cards (Inspired by Reference Bottom-Left) */}
              <div className="pt-4 grid sm:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-white border border-[#EAE5DE] p-5 shadow-md space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-devflow-blue">
                      01 · Build
                    </span>
                    <FiCode className="w-4 h-4 text-devflow-blue" />
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Websites, SaaS platforms, custom ERP/CRM &amp; AI
                    automation.
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {buildServicesList.slice(0, 3).map((s) => (
                      <Link
                        key={s.label}
                        href={s.href}
                        className="text-[10px] font-mono font-semibold uppercase px-2 py-1 rounded-md bg-[#FAF7F3] border border-[#EAE5DE] text-slate-700 hover:border-devflow-blue hover:text-devflow-blue transition-colors"
                      >
                        {s.label}
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl bg-white border border-[#EAE5DE] p-5 shadow-md space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-devflow-blue">
                      02 · Grow
                    </span>
                    <FiTrendingUp className="w-4 h-4 text-devflow-blue" />
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Technical SEO, Local SEO, AEO/GEO &amp; conversion strategy.
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {growServicesList.slice(0, 3).map((s) => (
                      <Link
                        key={s.label}
                        href={s.href}
                        className="text-[10px] font-mono font-semibold uppercase px-2 py-1 rounded-md bg-[#FAF7F3] border border-[#EAE5DE] text-slate-700 hover:border-devflow-blue hover:text-devflow-blue transition-colors"
                      >
                        {s.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Orbital Arc + Verified Metrics */}
            <div className="lg:col-span-6 relative min-h-[440px] flex items-center justify-center lg:justify-end">
              <div className="relative w-[360px] h-[360px] sm:w-[440px] sm:h-[440px] flex items-center justify-center">
                {/* Rotating Orbital Track + 6 Glowing Orbs */}
                <motion.div
                  aria-hidden="true"
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 32,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute inset-0 rounded-full border-[32px] border-[#EAE5DE]/80 shadow-inner"
                >
                  {/* Orb 1: Top — Engineering */}
                  <motion.div
                    animate={{ rotate: -360 }}
                    transition={{
                      duration: 32,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="absolute -top-9 left-1/2 -translate-x-1/2 w-14 h-14 rounded-full bg-slate-900 text-white shadow-[0_10px_25px_rgba(15,23,42,0.28)] flex items-center justify-center border-4 border-[#FAF7F3]"
                  >
                    <FiCode className="w-5 h-5" />
                  </motion.div>

                  {/* Orb 2: Top-Right — Growth / SEO */}
                  <motion.div
                    animate={{ rotate: -360 }}
                    transition={{
                      duration: 32,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="absolute top-[12%] -right-4 w-13 h-13 rounded-full bg-devflow-blue text-white shadow-[0_10px_25px_rgba(2,37,220,0.35)] flex items-center justify-center border-4 border-[#FAF7F3]"
                  >
                    <FiTrendingUp className="w-5 h-5" />
                  </motion.div>

                  {/* Orb 3: Bottom-Right — Global */}
                  <motion.div
                    animate={{ rotate: -360 }}
                    transition={{
                      duration: 32,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="absolute bottom-[12%] -right-4 w-13 h-13 rounded-full bg-white text-devflow-blue shadow-lg flex items-center justify-center border-4 border-[#EAE5DE]"
                  >
                    <FiGlobe className="w-5 h-5" />
                  </motion.div>

                  {/* Orb 4: Bottom — Automation / Speed */}
                  <motion.div
                    animate={{ rotate: -360 }}
                    transition={{
                      duration: 32,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="absolute -bottom-9 left-1/2 -translate-x-1/2 w-14 h-14 rounded-full bg-[#1E3A8A] text-white shadow-[0_10px_25px_rgba(30,58,138,0.3)] flex items-center justify-center border-4 border-[#FAF7F3]"
                  >
                    <FiZap className="w-5 h-5" />
                  </motion.div>

                  {/* Orb 5: Bottom-Left — Search */}
                  <motion.div
                    animate={{ rotate: -360 }}
                    transition={{
                      duration: 32,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="absolute bottom-[12%] -left-4 w-13 h-13 rounded-full bg-[#EAF0FF] text-devflow-blue shadow-lg flex items-center justify-center border-4 border-white"
                  >
                    <FiSearch className="w-5 h-5" />
                  </motion.div>

                  {/* Orb 6: Top-Left — Security / IP */}
                  <motion.div
                    animate={{ rotate: -360 }}
                    transition={{
                      duration: 32,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="absolute top-[12%] -left-4 w-13 h-13 rounded-full bg-white text-slate-900 shadow-lg flex items-center justify-center border-4 border-[#EAE5DE]"
                  >
                    <FiShield className="w-5 h-5" />
                  </motion.div>
                </motion.div>

                {/* Stationary Center Metrics */}
                <div className="relative z-10 text-center space-y-5 px-6">
                  <div>
                    <p className="font-display text-3xl sm:text-4xl font-bold text-slate-900">
                      100%
                    </p>
                    <p className="text-xs text-slate-500">
                      Source code &amp; IP ownership
                    </p>
                  </div>
                  <div>
                    <p className="font-display text-3xl sm:text-4xl font-bold text-slate-900">
                      Build + Grow
                    </p>
                    <p className="text-xs text-slate-500">
                      One integrated team
                    </p>
                  </div>
                  <div>
                    <p className="font-display text-3xl sm:text-4xl font-bold text-slate-900">
                      3-Layer
                    </p>
                    <p className="text-xs text-slate-500">
                      Ahmedabad · India · Global
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 04: Digital Marketing Agency in Ahmedabad (Visual Split 1) */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="section-container space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-6 space-y-6">
              <span className="inline-block px-3.5 py-1 rounded-full bg-devflow-blue-50 border border-devflow-blue-100 text-devflow-blue text-[11px] font-mono font-semibold uppercase tracking-wider">
                Digital Marketing Services
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold text-slate-900 tracking-tight leading-tight">
                Looking for a Digital Marketing Agency in Ahmedabad That
                Understands Your Business?
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Your customers are already searching online for the products and
                services you offer. The question is whether they find your
                business or your competitors.
              </p>
              <p className="text-base text-slate-600 leading-relaxed">
                DevFlow helps businesses in Ahmedabad build a stronger digital
                presence through practical digital marketing strategies. We
                don&apos;t believe in marketing activities that look impressive
                in reports but fail to support business goals. Every strategy
                has a clear purpose, measurable objectives and a direct
                connection to your business.
              </p>
              <div className="pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-900 text-white px-7 py-3.5 text-sm font-semibold hover:bg-slate-800 transition-colors"
                >
                  Get a Digital Marketing Consultation
                  <FiArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Right Photo + Floating Growth UI Card */}
            <div className="lg:col-span-6 relative">
              <div className="relative rounded-3xl overflow-hidden shadow-[0_24px_60px_-15px_rgba(15,23,42,0.16)] border border-slate-200 aspect-[4/3]">
                <Image
                  src="/images/feature-team-collab.jpg"
                  alt="DevFlow digital marketing and engineering team in Ahmedabad"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-slate-900/10" />
              </div>

              <div className="sm:absolute sm:bottom-6 sm:right-6 md:w-80 mt-4 sm:mt-0 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200 shadow-2xl p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-500">
                    Connected Growth Stack
                  </span>
                  <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-devflow-blue text-white">
                    Ahmedabad &amp; Global
                  </span>
                </div>
                <p className="font-display text-lg font-bold text-slate-900">
                  SEO · Local · Ads · CRO
                </p>
                <svg
                  viewBox="0 0 240 54"
                  className="w-full h-12 text-devflow-blue"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M4 46 L45 38 L85 40 L125 25 L165 28 L205 12 L236 7"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="236" cy="7" r="4" fill="currentColor" />
                </svg>
                <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1 border-t border-slate-100">
                  <span>Organic Search</span>
                  <span>AI Discovery</span>
                  <span>Conversion</span>
                </div>
              </div>
            </div>
          </div>

          {/* H3: Our Digital Marketing Services (Interactive Expanding Accordion) */}
          <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <span className="text-xs font-mono font-semibold uppercase tracking-wider text-devflow-blue">
                  Services
                </span>
                <h3 className="font-display text-2xl sm:text-4xl font-bold text-slate-900 mt-1">
                  Our Digital Marketing Services
                </h3>
              </div>
              <p className="text-sm text-slate-600 max-w-md">
                Click or hover any capability to explore how DevFlow connects
                technical SEO, local search, AI visibility, and conversion
                strategy.
              </p>
            </div>

            {/* Desktop Horizontal Expanding Accordion */}
            <div className="hidden lg:flex gap-3.5 h-[360px]">
              {digitalMarketingItems.map((item, idx) => {
                const isActive = idx === activeMarketingIndex;
                return (
                  <motion.button
                    key={item.num}
                    type="button"
                    layout
                    transition={{
                      layout: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
                    }}
                    onClick={() => setActiveMarketingIndex(idx)}
                    onMouseEnter={() => setActiveMarketingIndex(idx)}
                    className={`relative rounded-3xl overflow-hidden text-left flex flex-col justify-between p-6 cursor-pointer ${
                      isActive
                        ? "flex-[3.4] bg-gradient-to-br from-[#081e6b] via-[#1E3A8A] to-[#0225DC] text-white shadow-[0_24px_50px_-12px_rgba(2,37,220,0.38)]"
                        : "flex-[0.65] bg-[#FAF7F3] border border-[#EAE5DE] text-slate-900 hover:border-devflow-blue/40 hover:bg-[#FFF5EC] transition-colors"
                    }`}
                  >
                    {isActive ? (
                      <>
                        {/* Subtle Ambient Glow */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute -top-20 -right-20 w-64 h-64 rounded-full bg-sky-400/20 blur-3xl"
                        />
                        <motion.div
                          key={`active-${item.num}`}
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.35, ease: "easeOut" }}
                          className="relative z-10 space-y-3 max-w-md pt-4"
                        >
                          <span className="inline-block text-[10px] font-mono uppercase tracking-widest text-sky-200 bg-white/10 px-2.5 py-1 rounded-full">
                            DevFlow Growth Capability
                          </span>
                          <h4 className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight">
                            {item.title}
                          </h4>
                          <p className="text-sm text-slate-200 leading-relaxed">
                            {item.desc}
                          </p>
                        </motion.div>
                        <div className="relative z-10 flex items-center justify-between w-full pt-4">
                          <span className="w-11 h-11 rounded-full bg-white text-slate-900 font-mono text-sm font-bold flex items-center justify-center shadow-sm">
                            {item.num}
                          </span>
                          <Link
                            href="/services/digital-marketing"
                            onClick={(e) => e.stopPropagation()}
                            aria-label={`Explore ${item.title}`}
                            className="w-11 h-11 rounded-full bg-white/15 hover:bg-white text-white hover:text-devflow-blue border border-white/30 flex items-center justify-center transition-all hover:scale-105"
                          >
                            <FiArrowUpRight className="w-5 h-5" />
                          </Link>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="flex-1 flex items-center justify-center">
                          <span className="[writing-mode:vertical-rl] rotate-180 font-display text-sm font-semibold text-slate-800 whitespace-nowrap">
                            {item.title}
                          </span>
                        </div>
                        <span className="w-10 h-10 mx-auto rounded-full bg-[#EAE5DE] text-slate-700 font-mono text-xs font-bold flex items-center justify-center shrink-0">
                          {item.num}
                        </span>
                      </>
                    )}
                  </motion.button>
                );
              })}
            </div>

            {/* Mobile / Tablet Fallback */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:hidden">
              {digitalMarketingItems.map((item) => (
                <div
                  key={item.num}
                  className="rounded-2xl border border-[#EAE5DE] bg-[#FAF7F3] p-6 space-y-2.5"
                >
                  <span className="text-xs font-mono font-semibold text-devflow-blue">
                    {item.num}
                  </span>
                  <h4 className="font-display text-lg font-bold text-slate-900">
                    {item.title}
                  </h4>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 05: Web Development Company in Ahmedabad (Visual Split 2) */}
      <section className="py-20 lg:py-28 bg-devflow-peach border-y border-devflow-peach-200/70">
        <div className="section-container space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Left Portrait + Floating Card */}
            <div className="lg:col-span-6 relative order-2 lg:order-1">
              <div className="relative rounded-3xl overflow-hidden shadow-[0_24px_60px_-15px_rgba(15,23,42,0.16)] border border-slate-200 aspect-[4/3]">
                <Image
                  src="/images/feature-strategist.jpg"
                  alt="DevFlow web engineering and digital strategy specialist"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>

              <div className="sm:absolute sm:bottom-6 sm:left-6 md:w-64 mt-4 sm:mt-0 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200 shadow-2xl p-5 flex items-center gap-4">
                <div className="relative w-14 h-14 shrink-0 flex items-center justify-center">
                  <svg viewBox="0 0 36 36" className="w-14 h-14 -rotate-90">
                    <circle
                      cx="18"
                      cy="18"
                      r="15"
                      fill="none"
                      stroke="#e2e8f0"
                      strokeWidth="3.5"
                    />
                    <circle
                      cx="18"
                      cy="18"
                      r="15"
                      fill="none"
                      stroke="#0225dc"
                      strokeWidth="3.5"
                      strokeDasharray="78 100"
                      strokeLinecap="round"
                    />
                  </svg>
                  <span className="absolute text-[10px] font-mono font-bold text-devflow-blue">
                    100%
                  </span>
                </div>
                <div>
                  <p className="text-xs font-mono text-slate-500">Ownership</p>
                  <p className="font-display text-sm font-bold text-slate-900">
                    Clean Codebase
                  </p>
                  <p className="text-[11px] text-slate-600 mt-0.5">
                    Search-friendly SSR
                  </p>
                </div>
              </div>
            </div>

            {/* Right Copy + Development Approach */}
            <div className="lg:col-span-6 space-y-6 order-1 lg:order-2">
              <span className="inline-block px-3.5 py-1 rounded-full bg-devflow-blue-50 border border-devflow-blue-100 text-devflow-blue text-[11px] font-mono font-semibold uppercase tracking-wider">
                Web Development &amp; Engineering
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold text-slate-900 tracking-tight leading-tight">
                A Web Development Company in Ahmedabad Focused on More Than Just
                Design.
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Your website is often the first interaction someone has with
                your business. It should communicate trust, explain your
                services clearly and make it easy for potential customers to
                take the next step.
              </p>
              <p className="text-base text-slate-600 leading-relaxed">
                DevFlow provides website design and development services for
                businesses that need more than a basic online presence—combining
                thoughtful design, reliable engineering and search-friendly
                architecture.
              </p>

              {/* H3: Our Development Approach */}
              <div className="rounded-2xl bg-white border border-slate-200 p-5 space-y-3">
                <h3 className="font-display text-base font-bold text-slate-900">
                  Our Development Approach
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-slate-700">
                  {devApproachSteps.map((step) => (
                    <li key={step} className="flex items-start gap-2">
                      <FiCheckCircle className="w-4 h-4 text-devflow-blue shrink-0 mt-0.5" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-900 text-white px-7 py-3.5 text-sm font-semibold hover:bg-slate-800 transition-colors"
                >
                  Discuss Your Development Project
                  <FiArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* H3: What We Build */}
          <div className="space-y-8">
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
              What We Build
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {webBuildItems.map((item) => (
                <Link
                  key={item.title}
                  href={item.href}
                  className="group rounded-2xl bg-white border border-slate-200 p-6 hover:border-devflow-blue/70 hover:shadow-md transition-all"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-display text-lg font-bold text-slate-900 group-hover:text-devflow-blue transition-colors">
                      {item.title}
                    </h4>
                    <FiArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-devflow-blue shrink-0" />
                  </div>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                    {item.desc}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 06: SEO, AEO, GEO and AI Search */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="section-container space-y-12">
          <div className="max-w-3xl space-y-4">
            <span className="inline-block px-3.5 py-1 rounded-full bg-devflow-blue-50 border border-devflow-blue-100 text-devflow-blue text-[11px] font-mono font-semibold uppercase tracking-wider">
              Search Visibility
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-slate-900 tracking-tight leading-tight">
              Be Visible Where Your Customers Search — From Google to AI-Powered
              Discovery.
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Search behaviour is evolving. Customers discover businesses
              through traditional search engines, local search results,
              conversational queries and AI-powered search experiences. DevFlow
              helps businesses strengthen their search visibility through a
              connected approach to SEO, AEO and GEO.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {searchVisibilityCards.map((card) => (
              <Link
                key={card.tag}
                href={card.href}
                className="group rounded-2xl border border-slate-200 bg-slate-50/60 p-6 hover:bg-white hover:border-devflow-blue/70 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-devflow-blue bg-devflow-blue-50 px-2.5 py-1 rounded-md mb-4">
                    <FiSearch className="w-3 h-3" />
                    {card.tag}
                  </span>
                  <h3 className="font-display text-lg font-bold text-slate-900 group-hover:text-devflow-blue transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">
                    {card.desc}
                  </p>
                </div>
                <span className="mt-5 text-xs font-semibold text-devflow-blue inline-flex items-center gap-1">
                  Learn more <FiArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>

          <div className="rounded-2xl bg-devflow-blue-50/80 border border-devflow-blue-100 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <p className="text-sm sm:text-base text-slate-800 font-medium max-w-2xl leading-relaxed">
              Our focus is not on manipulating search algorithms. It&apos;s on
              creating useful content, technically sound websites and
              trustworthy business information that deserves to be discovered.
            </p>
            <Link
              href="/services/geo-aeo"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-devflow-blue text-white px-6 py-3.5 text-sm font-semibold hover:bg-devflow-blue-700 transition-colors shrink-0"
            >
              Improve Your Search Visibility
              <FiArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 07: Industries We Serve */}
      <section className="py-20 lg:py-28 bg-devflow-peach border-y border-devflow-peach-200/70">
        <div className="section-container space-y-12">
          <div className="max-w-3xl space-y-4">
            <span className="inline-block px-3.5 py-1 rounded-full bg-devflow-blue-50 border border-devflow-blue-100 text-devflow-blue text-[11px] font-mono font-semibold uppercase tracking-wider">
              Industry Experience
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-slate-900 tracking-tight leading-tight">
              Digital Solutions for Businesses With Different Goals and
              Challenges.
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Every industry has different customers, operational requirements
              and growth challenges. Our development and marketing strategies
              are designed around the business rather than forcing every client
              into the same template.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {industriesList.map((ind) => (
              <Link
                key={ind.name}
                href={ind.href}
                className="group rounded-2xl bg-white border border-slate-200 p-7 hover:border-devflow-blue/70 hover:shadow-md transition-all"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-xl font-bold text-slate-900 group-hover:text-devflow-blue transition-colors">
                    {ind.name}
                  </h3>
                  <FiArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-devflow-blue shrink-0" />
                </div>
                <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">
                  {ind.desc}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 08: Our Process */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="section-container space-y-12">
          <div className="max-w-3xl space-y-4">
            <span className="inline-block px-3.5 py-1 rounded-full bg-devflow-blue-50 border border-devflow-blue-100 text-devflow-blue text-[11px] font-mono font-semibold uppercase tracking-wider">
              How We Work
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-slate-900 tracking-tight leading-tight">
              From the First Conversation to Continuous Digital Growth.
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Good digital work starts with understanding the business. We take
              the time to understand your goals, identify the right approach and
              build a solution that supports your next stage of growth.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {processSteps.map((step) => (
              <div
                key={step.num}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block text-xs font-mono font-semibold text-devflow-blue bg-devflow-blue-50 px-2.5 py-1 rounded-md">
                    {step.num}
                  </span>
                  <h3 className="font-display text-lg font-bold text-slate-900 mt-3">
                    {step.title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 09: Why Choose DevFlow? */}
      <section className="py-20 lg:py-28 bg-devflow-peach border-y border-devflow-peach-200/70">
        <div className="section-container space-y-12">
          <div className="max-w-3xl space-y-4">
            <span className="inline-block px-3.5 py-1 rounded-full bg-devflow-blue-50 border border-devflow-blue-100 text-devflow-blue text-[11px] font-mono font-semibold uppercase tracking-wider">
              The DevFlow Difference
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-slate-900 tracking-tight leading-tight">
              Why Businesses Choose DevFlow as Their Digital Growth Partner.
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Choosing an agency is about more than comparing service lists. You
              need a team that understands what you&apos;re trying to achieve
              and can connect the right technical and marketing decisions to
              those goals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {differentiators.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl bg-white border border-slate-200 p-7 space-y-3"
              >
                <FiCheckCircle className="w-5 h-5 text-devflow-blue" />
                <h3 className="font-display text-xl font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 10: Ahmedabad Local Relevance */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="section-container">
          <div className="rounded-3xl border border-slate-200 bg-slate-50/80 p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-devflow-blue-50 border border-devflow-blue-100 text-devflow-blue text-[11px] font-mono font-semibold uppercase tracking-wider">
                <FiMapPin className="w-3.5 h-3.5" />
                Based in Ahmedabad
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight leading-tight">
                Helping Ahmedabad Businesses Build a Stronger Digital Presence.
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Ahmedabad is home to businesses across manufacturing,
                healthcare, professional services, technology, retail and
                emerging industries. As more customers rely on online search to
                discover local businesses, having a strong digital presence has
                become increasingly important.
              </p>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                As a digital marketing and web development agency serving
                Ahmedabad and Gujarat, DevFlow brings website engineering,
                search optimization and digital growth capabilities together—and
                also partners remotely with teams across India and
                internationally.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
              <Link
                href="/locations/ahmedabad"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-900 text-white px-7 py-3.5 text-sm font-semibold hover:bg-slate-800 transition-colors"
              >
                Talk to Our Ahmedabad Team
                <FiArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white text-slate-900 px-7 py-3.5 text-sm font-semibold hover:border-devflow-blue hover:text-devflow-blue transition-colors"
              >
                Request a Consultation
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 11: Case Studies and Proof */}
      <section className="py-20 lg:py-28 bg-devflow-peach border-y border-devflow-peach-200/70">
        <div className="section-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <span className="inline-block px-3.5 py-1 rounded-full bg-devflow-blue-50 border border-devflow-blue-100 text-devflow-blue text-[11px] font-mono font-semibold uppercase tracking-wider">
                Selected Work
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
                Real Projects. Thoughtful Engineering. Measurable Progress.
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                Explore how we approach business challenges through website
                development, software engineering and digital growth strategies.
              </p>
            </div>
            <Link
              href="/work"
              className="inline-flex items-center gap-2 text-sm font-semibold text-devflow-blue hover:underline shrink-0"
            >
              View all case studies <FiArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {featuredWork.map((project, idx) => (
              <Link
                key={project.slug}
                href={`/work/${project.slug}`}
                className="group rounded-3xl border border-slate-200 bg-white overflow-hidden hover:border-devflow-blue/60 hover:shadow-xl transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="h-36 bg-gradient-to-br from-[#081e6b] via-[#0225dc] to-[#2563eb] p-6 flex flex-col justify-between text-white">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono px-3 py-1 rounded-full bg-white/15">
                        {project.category}
                      </span>
                      <span className="text-xs font-mono text-blue-100">
                        0{idx + 1}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-white">
                      {project.title}
                    </h3>
                  </div>

                  <div className="p-6 space-y-4">
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {project.description}
                    </p>
                    {project.results[0] && (
                      <p className="text-xs text-slate-700 bg-slate-50 border border-slate-200/80 rounded-xl p-3 font-medium">
                        {project.results[0]}
                      </p>
                    )}
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.slice(0, 4).map((t) => (
                        <span
                          key={t}
                          className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-700"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-slate-700 group-hover:text-devflow-blue">
                  <span>Read case study</span>
                  <FiArrowUpRight className="w-4 h-4" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 12: Founders and Team */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="section-container">
          <div className="max-w-3xl mb-14 space-y-4">
            <span className="inline-block px-3.5 py-1 rounded-full bg-devflow-blue-50 border border-devflow-blue-100 text-devflow-blue text-[11px] font-mono font-semibold uppercase tracking-wider">
              The People Behind DevFlow
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-slate-900 tracking-tight leading-tight">
              Built by Engineers and Strategists Who Stay Hands-On.
            </h2>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              DevFlow brings together technical thinking, practical
              problem-solving and a business-focused approach to digital work.
              Our leadership stays directly involved from understanding your
              problem first to taking responsibility for the final quality.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {foundersData.map((founder) => (
              <div
                key={founder.name}
                className="rounded-3xl border border-slate-200 bg-slate-50/70 p-7 sm:p-9 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-5">
                    <Image
                      src={founder.image}
                      alt={`${founder.name} — ${founder.role}`}
                      width={104}
                      height={104}
                      className="w-24 h-24 rounded-2xl object-cover border-2 border-white shadow-md shrink-0"
                    />
                    <div>
                      <h3 className="font-display text-2xl font-bold text-slate-900">
                        {founder.name}
                      </h3>
                      <p className="text-sm font-semibold text-devflow-blue mt-0.5">
                        {founder.role}
                      </p>
                      <p className="text-xs font-mono text-slate-500 mt-1">
                        {founder.focus}
                      </p>
                    </div>
                  </div>

                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {founder.bio}
                  </p>

                  <div className="space-y-2">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500 font-semibold block">
                      Areas of Expertise
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {founder.domains.map((domain) => (
                        <span
                          key={domain}
                          className="px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-medium text-slate-700"
                        >
                          {domain}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200/80 flex flex-wrap items-center gap-5 text-xs font-semibold text-slate-700">
                  <a
                    href={founder.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-devflow-blue transition-colors"
                  >
                    <FiLinkedin className="w-4 h-4 text-devflow-blue" />
                    LinkedIn
                  </a>
                  <a
                    href={founder.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-devflow-blue transition-colors"
                  >
                    <FiGithub className="w-4 h-4 text-devflow-blue" />
                    GitHub
                  </a>
                  <a
                    href={founder.portfolio}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-devflow-blue transition-colors"
                  >
                    <FiGlobe className="w-4 h-4 text-devflow-blue" />
                    Website
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 13: Resources and Insights */}
      <section className="py-20 lg:py-24 bg-devflow-peach border-y border-devflow-peach-200/70">
        <div className="section-container space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <span className="inline-block px-3.5 py-1 rounded-full bg-devflow-blue-50 border border-devflow-blue-100 text-devflow-blue text-[11px] font-mono font-semibold uppercase tracking-wider">
                From Our Experience
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
                Practical Insights on Technology, SEO and Digital Growth.
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                Explore useful guides, technical breakdowns and practical
                insights to help your business make better digital decisions.
              </p>
            </div>
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm font-semibold text-devflow-blue hover:underline shrink-0"
            >
              Read all articles <FiArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Topic Category Pills */}
          <div className="flex flex-wrap gap-2">
            {insightCategories.map((cat) => (
              <Link
                key={cat.label}
                href={cat.href}
                className="px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-medium text-slate-700 hover:border-devflow-blue hover:text-devflow-blue transition-colors"
              >
                {cat.label}
              </Link>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {latestInsights.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group rounded-3xl border border-slate-200 bg-white overflow-hidden hover:border-devflow-blue/60 hover:shadow-lg transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-44 w-full bg-slate-100 overflow-hidden">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between text-xs text-slate-500 mb-2.5">
                      <span className="font-mono text-devflow-blue font-semibold">
                        {post.category}
                      </span>
                      <span>{post.readTime}</span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-slate-900 group-hover:text-devflow-blue transition-colors leading-snug">
                      {post.title}
                    </h3>
                    <p className="text-sm text-slate-600 mt-2.5 leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-5">
                  <span className="text-xs font-semibold text-devflow-blue inline-flex items-center gap-1">
                    Read guide <FiArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 14: FAQ (All 10 AEO Questions) */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="section-container max-w-4xl mx-auto">
          <div className="text-center mb-12 space-y-3">
            <span className="inline-block px-3.5 py-1 rounded-full bg-devflow-blue-50 border border-devflow-blue-100 text-devflow-blue text-[11px] font-mono font-semibold uppercase tracking-wider">
              FAQ
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
              Frequently Asked Questions About Digital Marketing and Web
              Development.
            </h2>
          </div>

          <div className="space-y-3">
            {homeFaqs.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={faq.q}
                  className={`rounded-2xl border transition-colors overflow-hidden ${
                    isOpen
                      ? "bg-[#dbeafe]/60 border-devflow-blue-200"
                      : "bg-white border-slate-200"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4"
                  >
                    <span className="font-display text-base font-bold text-slate-900">
                      {faq.q}
                    </span>
                    <FiChevronDown
                      className={`w-5 h-5 text-slate-700 shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-devflow-blue" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-slate-700 leading-relaxed">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 15: Final Atmospheric Sapphire CTA Banner */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="section-container">
          <div className="relative rounded-3xl overflow-hidden shadow-[0_28px_70px_-20px_rgba(2,37,220,0.35)]">
            <Image
              src="/images/hero-sky-bg.jpg"
              alt=""
              fill
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#081e6b]/92 via-[#0225dc]/78 to-[#0b2785]/85" />

            <div className="relative z-10 p-8 sm:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center text-white">
              <div className="lg:col-span-7 space-y-5">
                <span className="inline-block px-3.5 py-1 rounded-full bg-white/15 backdrop-blur-sm border border-white/25 text-white text-[11px] font-mono font-semibold uppercase tracking-wider">
                  Let&apos;s Build Something That Moves Your Business Forward
                </span>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight text-white">
                  Ready to Build a Digital Presence That Actually Works for Your
                  Business?
                </h2>
                <p className="text-white/90 text-sm sm:text-base max-w-xl leading-relaxed">
                  Whether you need a new website, custom software, stronger
                  search visibility or a complete digital marketing strategy,
                  let&apos;s discuss what your business needs next.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-white text-slate-900 px-7 py-3.5 text-sm font-semibold hover:bg-blue-50 transition-colors"
                  >
                    Start Your Project
                    <FiArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/40 text-white px-7 py-3.5 text-sm font-semibold hover:bg-white/10 transition-colors"
                  >
                    Talk to Our Team
                  </Link>
                </div>
              </div>

              {/* Right Mini Preview Card */}
              <div className="lg:col-span-5 hidden lg:block">
                <div className="rounded-3xl bg-white text-slate-900 p-6 shadow-2xl max-w-xs ml-auto space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-semibold text-devflow-blue">
                      DevFlow Studio
                    </span>
                    <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-devflow-blue-50 text-devflow-blue font-semibold">
                      Ahmedabad · Global
                    </span>
                  </div>
                  <p className="font-display text-xl font-bold">
                    Free Site &amp; Growth Audit
                  </p>
                  <ul className="space-y-2 text-xs text-slate-600">
                    <li className="flex items-center gap-2">
                      <FiCheck className="w-3.5 h-3.5 text-devflow-blue" />
                      Speed &amp; Core Web Vitals review
                    </li>
                    <li className="flex items-center gap-2">
                      <FiCheck className="w-3.5 h-3.5 text-devflow-blue" />
                      SEO, Local SEO &amp; AEO/GEO check
                    </li>
                    <li className="flex items-center gap-2">
                      <FiCheck className="w-3.5 h-3.5 text-devflow-blue" />
                      Conversion &amp; lead funnel plan
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
