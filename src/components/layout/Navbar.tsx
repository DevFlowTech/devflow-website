"use client";

import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "framer-motion";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { easeOut } from "@/lib/motion";
import { FiChevronDown, FiArrowUpRight } from "react-icons/fi";

const buildServices = [
  {
    label: "Web Development",
    desc: "Fast, conversion-ready websites & web apps",
    href: "/services/web-development",
  },
  {
    label: "Custom Software",
    desc: "Tailored business systems with 100% IP ownership",
    href: "/services/software-development",
  },
  {
    label: "SaaS Development",
    desc: "Multi-tenant products built to scale",
    href: "/services/saas-development",
  },
  {
    label: "E-Commerce Development",
    desc: "High-converting storefronts & headless commerce",
    href: "/services/ecommerce-development",
  },
  {
    label: "ERP & CRM Systems",
    desc: "Unified operations, inventory & sales pipelines",
    href: "/services/erp-crm-development",
  },
  {
    label: "AI Agents & Automation",
    desc: "Practical workflow automation & RAG pipelines",
    href: "/services/ai-automation",
  },
];

const growServices = [
  {
    label: "Search Engine Optimization (SEO)",
    desc: "Technical, on-page & local search growth",
    href: "/services/seo",
  },
  {
    label: "AEO & GEO (AI Search)",
    desc: "Visibility in ChatGPT, Perplexity & AI Overviews",
    href: "/services/geo-aeo",
  },
  {
    label: "Digital Marketing",
    desc: "Full-funnel acquisition & content strategy",
    href: "/services/digital-marketing",
  },
  {
    label: "Performance Marketing",
    desc: "ROI-focused PPC, paid search & paid social",
    href: "/services/performance-marketing",
  },
  {
    label: "Conversion Optimization (CRO)",
    desc: "Turn more existing traffic into booked leads",
    href: "/services/conversion-optimization",
  },
];

const navLinks = [
  { label: "Work", href: "/work" },
  { label: "Industries", href: "/industries" },
  { label: "Resources", href: "/resources" },
  { label: "About", href: "/about" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { scrollY, scrollYProgress } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 40);
  });

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsServicesOpen(false);
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const openServicesMenu = () => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    setIsServicesOpen(true);
  };

  const closeServicesMenu = () => {
    closeTimeoutRef.current = setTimeout(() => setIsServicesOpen(false), 120);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/90 backdrop-blur-xl border-b border-slate-200/80 shadow-[0_4px_24px_rgba(15,23,42,0.06)]"
            : "bg-white/75 backdrop-blur-md border-b border-slate-200/40"
        }`}
      >
        <nav className="section-container" aria-label="Primary Navigation">
          <div
            className={`flex items-center justify-between transition-all duration-300 ${
              isScrolled ? "h-16" : "h-20"
            }`}
          >
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group shrink-0">
              <Image
                src="/logo.png"
                alt="DevFlow"
                width={48}
                height={48}
                className={`object-contain transition-all duration-300 ${
                  isScrolled ? "w-9 h-9" : "w-11 h-11"
                }`}
                priority
              />
              <span
                className={`font-display font-bold tracking-tight text-slate-900 group-hover:text-devflow-blue transition-colors duration-200 ${
                  isScrolled ? "text-xl" : "text-2xl"
                }`}
              >
                DevFlow
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {/* Services Mega Menu Trigger */}
              <div
                ref={dropdownRef}
                className="relative"
                onMouseEnter={openServicesMenu}
                onMouseLeave={closeServicesMenu}
              >
                <button
                  type="button"
                  aria-expanded={isServicesOpen}
                  aria-haspopup="true"
                  onClick={() => setIsServicesOpen((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-slate-700 hover:text-devflow-blue transition-colors duration-150 rounded-lg"
                >
                  Services
                  <FiChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      isServicesOpen ? "rotate-180 text-devflow-blue" : ""
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {isServicesOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.18, ease: easeOut }}
                      className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[720px] max-w-[92vw]"
                    >
                      <div className="bg-white rounded-2xl border border-slate-200 shadow-[0_24px_60px_-15px_rgba(15,23,42,0.16)] p-6">
                        <div className="grid grid-cols-2 gap-8">
                          {/* BUILD Column */}
                          <div>
                            <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-100">
                              <span className="text-xs font-mono font-semibold uppercase tracking-wider text-devflow-blue">
                                Build — Development
                              </span>
                            </div>
                            <ul className="space-y-1">
                              {buildServices.map((item) => (
                                <li key={item.href}>
                                  <Link
                                    href={item.href}
                                    onClick={() => setIsServicesOpen(false)}
                                    className="block px-3 py-2 rounded-xl hover:bg-slate-50 transition-colors group"
                                  >
                                    <span className="block text-sm font-semibold text-slate-900 group-hover:text-devflow-blue transition-colors">
                                      {item.label}
                                    </span>
                                    <span className="block text-xs text-slate-500 mt-0.5">
                                      {item.desc}
                                    </span>
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* GROW Column */}
                          <div>
                            <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-100">
                              <span className="text-xs font-mono font-semibold uppercase tracking-wider text-devflow-blue">
                                Grow — Marketing &amp; Search
                              </span>
                            </div>
                            <ul className="space-y-1">
                              {growServices.map((item) => (
                                <li key={item.href}>
                                  <Link
                                    href={item.href}
                                    onClick={() => setIsServicesOpen(false)}
                                    className="block px-3 py-2 rounded-xl hover:bg-slate-50 transition-colors group"
                                  >
                                    <span className="block text-sm font-semibold text-slate-900 group-hover:text-devflow-blue transition-colors">
                                      {item.label}
                                    </span>
                                    <span className="block text-xs text-slate-500 mt-0.5">
                                      {item.desc}
                                    </span>
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                          <Link
                            href="/services"
                            onClick={() => setIsServicesOpen(false)}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-devflow-blue hover:underline"
                          >
                            View all services
                            <FiArrowUpRight className="w-3.5 h-3.5" />
                          </Link>
                          <Link
                            href="/contact"
                            onClick={() => setIsServicesOpen(false)}
                            className="text-xs font-medium text-slate-600 hover:text-slate-900"
                          >
                            Not sure where to start? Book a free audit →
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {navLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="px-4 py-2 text-sm font-medium text-slate-700 hover:text-devflow-blue transition-colors duration-150 rounded-lg"
                >
                  {item.label}
                </Link>
              ))}
            </div>

            {/* Primary CTA */}
            <div className="hidden lg:flex items-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full bg-devflow-blue text-white px-5 py-2.5 text-sm font-semibold shadow-sm hover:bg-devflow-blue-700 transition-colors duration-150"
              >
                Get a Proposal
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2.5 text-slate-900 rounded-lg hover:bg-slate-100 transition-colors"
              aria-label="Toggle mobile menu"
              aria-expanded={isMobileMenuOpen}
            >
              <div className="w-6 h-5 flex flex-col justify-between">
                <motion.span
                  animate={{
                    rotate: isMobileMenuOpen ? 45 : 0,
                    y: isMobileMenuOpen ? 9 : 0,
                  }}
                  transition={{ duration: 0.2, ease: easeOut }}
                  className="w-full h-0.5 bg-current rounded-full origin-left"
                />
                <motion.span
                  animate={{ opacity: isMobileMenuOpen ? 0 : 1 }}
                  transition={{ duration: 0.15 }}
                  className="w-full h-0.5 bg-current rounded-full"
                />
                <motion.span
                  animate={{
                    rotate: isMobileMenuOpen ? -45 : 0,
                    y: isMobileMenuOpen ? -9 : 0,
                  }}
                  transition={{ duration: 0.2, ease: easeOut }}
                  className="w-full h-0.5 bg-current rounded-full origin-left"
                />
              </div>
            </button>
          </div>
        </nav>

        {/* Top Scroll Progress Indicator */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-[2px] bg-devflow-blue origin-left z-50"
          style={{ scaleX: scrollYProgress }}
        />
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            <div
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.nav
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.28, ease: easeOut }}
              aria-label="Mobile Navigation"
              className="absolute right-0 top-0 bottom-0 w-full max-w-sm bg-white border-l border-slate-200 pt-24 pb-8 px-6 overflow-y-auto shadow-2xl"
            >
              <div className="flex flex-col gap-1">
                {/* Services Accordion */}
                <button
                  type="button"
                  onClick={() => setMobileServicesOpen((prev) => !prev)}
                  className="flex items-center justify-between w-full py-3 text-lg font-semibold text-slate-900 hover:text-devflow-blue transition-colors"
                >
                  <span>Services</span>
                  <FiChevronDown
                    className={`w-5 h-5 transition-transform duration-200 ${
                      mobileServicesOpen ? "rotate-180 text-devflow-blue" : ""
                    }`}
                  />
                </button>

                {mobileServicesOpen && (
                  <div className="pl-3 pb-3 space-y-4 border-l-2 border-slate-100 ml-1">
                    <div>
                      <p className="text-[11px] font-mono uppercase tracking-wider text-devflow-blue font-semibold mb-1.5">
                        Build — Development
                      </p>
                      <div className="space-y-1">
                        {buildServices.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="block py-1.5 text-sm text-slate-700 hover:text-devflow-blue"
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-[11px] font-mono uppercase tracking-wider text-devflow-blue font-semibold mb-1.5">
                        Grow — Marketing &amp; Search
                      </p>
                      <div className="space-y-1">
                        {growServices.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="block py-1.5 text-sm text-slate-700 hover:text-devflow-blue"
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {navLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block py-3 text-lg font-semibold text-slate-900 hover:text-devflow-blue transition-colors border-t border-slate-100"
                  >
                    {item.label}
                  </Link>
                ))}

                <div className="mt-6 pt-4 border-t border-slate-100">
                  <Link
                    href="/contact"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="inline-flex items-center justify-center w-full rounded-xl bg-devflow-blue text-white px-5 py-3.5 text-base font-semibold hover:bg-devflow-blue-700 transition-colors"
                  >
                    Get a Proposal
                  </Link>
                </div>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
