"use client";

import Link from "next/link";
import Image from "next/image";
import {
  FiArrowRight,
  FiArrowUpRight,
  FiCode,
  FiSearch,
  FiTrendingUp,
  FiLayers,
  FiCheck,
} from "react-icons/fi";

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative bg-devflow-peach pt-28 pb-12 lg:pt-36 lg:pb-16 overflow-hidden"
    >
      {/* Full-bleed atmospheric Sapphire Sky Backdrop */}
      <div className="absolute inset-x-0 top-0 h-[84%] pointer-events-none overflow-hidden">
        <Image
          src="/images/hero-sky-bg.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-top"
        />
        {/* High-contrast sapphire scrim for razor-sharp white hero typography */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#081e6b]/75 via-[#0225dc]/40 to-[#fff9f4]" />
      </div>

      {/* Framer-inspired Sweeping U-Curve Animated Text Ribbon */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none z-[2] overflow-hidden select-none hidden md:block"
      >
        <svg
          viewBox="0 0 1440 820"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full object-cover"
          preserveAspectRatio="none"
        >
          <defs>
            <path
              id="devflowHeroSweepPath"
              d="M -80 110 C 120 110, 130 260, 130 420 C 130 610, 320 670, 620 650 C 960 625, 1160 540, 1180 340 C 1195 190, 1310 120, 1520 95"
            />
          </defs>

          {/* Soft Pale-Blue Translucent Ribbon */}
          <use
            href="#devflowHeroSweepPath"
            stroke="#EAF0FF"
            strokeOpacity="0.82"
            strokeWidth="38"
            strokeLinecap="round"
          />

          {/* Continuously Moving Sapphire Text */}
          <text
            fill="#1E3A8A"
            fontSize="13.5"
            fontWeight="700"
            letterSpacing="0.14em"
            className="font-mono uppercase"
            dy="5"
          >
            <textPath href="#devflowHeroSweepPath" startOffset="0%">
              BUILD · ATTRACT · CONVERT · MEASURE · IMPROVE · WEB DEVELOPMENT ·
              CUSTOM SOFTWARE · TECHNICAL SEO · AEO &amp; GEO · AHMEDABAD ·
              INDIA · GLOBAL · BUILD · ATTRACT · CONVERT · MEASURE · IMPROVE ·
              WEB DEVELOPMENT · CUSTOM SOFTWARE · TECHNICAL SEO · AEO &amp; GEO
              · AHMEDABAD · INDIA · GLOBAL · BUILD · ATTRACT · CONVERT · MEASURE
              · IMPROVE · WEB DEVELOPMENT · CUSTOM SOFTWARE · TECHNICAL SEO ·
              AEO &amp; GEO · AHMEDABAD · INDIA · GLOBAL ·
              <animate
                attributeName="startOffset"
                from="0%"
                to="-33.33%"
                dur="22s"
                repeatCount="indefinite"
              />
            </textPath>
          </text>
        </svg>
      </div>

      <div className="section-container relative z-10">
        {/* Centered Headline Block */}
        <div className="max-w-4xl mx-auto text-center space-y-5">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/30 text-white text-[11px] font-mono font-semibold tracking-wider uppercase">
            <span
              className="w-1.5 h-1.5 rounded-full bg-white"
              aria-hidden="true"
            />
            Ahmedabad, India · Development &amp; Digital Growth
          </div>

          <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-white leading-[1.1] drop-shadow-[0_4px_24px_rgba(8,30,107,0.35)]">
            Digital Marketing &amp; Web Development Agency in Ahmedabad Helping
            Businesses Grow.
          </h1>

          <p className="text-base sm:text-lg text-white/95 max-w-2xl mx-auto leading-relaxed drop-shadow-[0_1px_8px_rgba(8,30,107,0.25)]">
            DevFlow is a digital marketing and web development agency in
            Ahmedabad helping businesses build a stronger online presence. From
            high-performing websites and custom software to SEO, AI search
            optimization and digital marketing, we bring technology and growth
            together under one team.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-900 text-white px-7 py-3.5 text-sm font-semibold shadow-lg hover:bg-slate-800 transition-colors w-full sm:w-auto"
            >
              Discuss Your Project
              <FiArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/work"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white/95 text-slate-900 px-7 py-3.5 text-sm font-semibold shadow-md hover:bg-white transition-colors w-full sm:w-auto"
            >
              Explore Our Work
              <FiArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Centered 9:16 Device Showcase + Floating Capability Cards */}
        <div className="relative max-w-5xl mx-auto mt-12 lg:mt-14 pt-2">
          <div className="relative flex flex-col md:flex-row items-center justify-center gap-6 md:gap-5">
            {/* Floating Left Card */}
            <div className="hidden md:block w-60 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200/90 shadow-[0_20px_50px_-12px_rgba(15,23,42,0.16)] p-4 md:mt-16 z-20">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-mono font-semibold text-devflow-blue uppercase">
                  01 · Build
                </span>
                <span className="w-6 h-6 rounded-lg bg-devflow-blue-50 text-devflow-blue flex items-center justify-center">
                  <FiCode className="w-3.5 h-3.5" />
                </span>
              </div>
              <p className="font-display text-base font-bold text-slate-900">
                100% IP Ownership
              </p>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                Fast Next.js websites, SaaS, ERP/CRM &amp; AI automation.
              </p>
            </div>

            {/* Center 9:16 Smartphone Frame (288 x 512 = exact 9:16) */}
            <div className="w-[288px] h-[512px] shrink-0 rounded-[2.75rem] bg-slate-950 p-[10px] shadow-[0_32px_70px_-15px_rgba(15,23,42,0.34)] border border-slate-700/70 z-10">
              <div className="rounded-[2.15rem] bg-white h-full overflow-hidden flex flex-col justify-between">
                {/* Top Status Bar & Dynamic Island */}
                <div>
                  <div className="px-5 pt-3 pb-2.5 flex items-center justify-between text-[10px] font-mono text-slate-500 border-b border-slate-100">
                    <span className="font-semibold text-slate-800">9:41</span>
                    <div className="w-20 h-4 rounded-full bg-slate-950" />
                    <span>5G</span>
                  </div>

                  {/* App Header & Content */}
                  <div className="p-4 space-y-3.5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Image
                          src="/logo.png"
                          alt="DevFlow"
                          width={26}
                          height={26}
                          className="w-6 h-6 object-contain"
                        />
                        <div>
                          <p className="text-xs font-bold text-slate-900 leading-tight">
                            DevFlow Studio
                          </p>
                          <p className="text-[10px] text-slate-500">
                            Build + Grow Hub
                          </p>
                        </div>
                      </div>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-devflow-blue-50 text-devflow-blue font-semibold">
                        Live
                      </span>
                    </div>

                    {/* Action Pills */}
                    <div className="grid grid-cols-2 gap-2">
                      <div className="rounded-full bg-devflow-blue text-white py-2 px-2.5 text-center text-[11px] font-semibold flex items-center justify-center gap-1">
                        <FiLayers className="w-3 h-3" />
                        Build
                      </div>
                      <div className="rounded-full bg-slate-100 text-slate-800 py-2 px-2.5 text-center text-[11px] font-semibold flex items-center justify-center gap-1">
                        <FiTrendingUp className="w-3 h-3 text-devflow-blue" />
                        Grow
                      </div>
                    </div>

                    {/* Core Stack Card */}
                    <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-3.5 space-y-2">
                      <p className="text-[10px] font-mono text-slate-500 uppercase">
                        Integrated Stack
                      </p>
                      <p className="font-display text-base font-bold text-slate-900">
                        Code + Search + Ads
                      </p>
                      <div className="flex flex-wrap gap-1">
                        <span className="text-[10px] px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-700">
                          Next.js
                        </span>
                        <span className="text-[10px] px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-700">
                          SEO / AEO
                        </span>
                        <span className="text-[10px] px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-700">
                          GEO
                        </span>
                        <span className="text-[10px] px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-700">
                          CRO
                        </span>
                      </div>
                    </div>

                    {/* Active Sprint Checklist */}
                    <div className="rounded-2xl bg-devflow-blue-50/70 border border-devflow-blue-100 p-3 space-y-2">
                      <p className="text-[10px] font-mono font-semibold text-devflow-blue uppercase">
                        Active Sprint Deliverables
                      </p>
                      <div className="space-y-1.5 text-[11px] text-slate-700">
                        <div className="flex items-center gap-2">
                          <FiCheck className="w-3 h-3 text-devflow-blue shrink-0" />
                          <span>SSR pages &amp; Core Web Vitals</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <FiCheck className="w-3 h-3 text-devflow-blue shrink-0" />
                          <span>JSON-LD &amp; AI Search readiness</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <FiCheck className="w-3 h-3 text-devflow-blue shrink-0" />
                          <span>Validated lead capture &amp; CRM</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom Founders & Home Bar */}
                <div className="px-4 pb-2.5 pt-2 border-t border-slate-100 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="flex -space-x-2">
                        <Image
                          src="/prince.jpg"
                          alt="Prince Gajjar"
                          width={28}
                          height={28}
                          className="w-7 h-7 rounded-full object-cover border-2 border-white"
                        />
                        <Image
                          src="/bhavin.jpg"
                          alt="Bhavin Rajput"
                          width={28}
                          height={28}
                          className="w-7 h-7 rounded-full object-cover border-2 border-white"
                        />
                      </div>
                      <span className="text-[10px] text-slate-500">
                        Founder-led
                      </span>
                    </div>
                    <span className="text-[10px] font-semibold text-devflow-blue">
                      24h SLA
                    </span>
                  </div>
                  <div className="w-24 h-1 rounded-full bg-slate-300 mx-auto" />
                </div>
              </div>
            </div>

            {/* Floating Right Card */}
            <div className="hidden md:block w-60 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200/90 shadow-[0_20px_50px_-12px_rgba(15,23,42,0.16)] p-4 md:-mt-14 z-20">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-mono font-semibold text-devflow-blue uppercase">
                  02 · Grow
                </span>
                <span className="w-6 h-6 rounded-lg bg-devflow-blue-50 text-devflow-blue flex items-center justify-center">
                  <FiSearch className="w-3.5 h-3.5" />
                </span>
              </div>
              <p className="font-display text-base font-bold text-slate-900">
                SEO + AEO + GEO
              </p>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                Built to rank in Google &amp; get cited by ChatGPT and
                Perplexity.
              </p>
            </div>
          </div>

          {/* Bottom-left verified highlight */}
          <div className="mt-8 flex flex-wrap items-center justify-center md:justify-between gap-4 text-xs text-slate-600 border-t border-slate-200/70 pt-5">
            <div className="flex items-center gap-2 font-medium text-slate-800">
              <span className="w-5 h-5 rounded-full bg-devflow-blue text-white flex items-center justify-center">
                <FiCheck className="w-3 h-3" />
              </span>
              <span>
                One team for strategy, development, search visibility and
                digital growth.
              </span>
            </div>
            <div className="flex items-center gap-5 font-mono text-[11px] text-slate-500">
              <span>Ahmedabad · Gujarat · Global</span>
              <span>Build + Grow</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
