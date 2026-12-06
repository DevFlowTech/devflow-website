# DevFlow — Master Implementation Plan

**Reference:** [DEVFLOW_AUDIT.md](./DEVFLOW_AUDIT.md) & [REDESIGN_AND_GROWTH_STRATEGY.md](../REDESIGN_AND_GROWTH_STRATEGY.md)

---

## Phase 1: Brand Foundation, Design System & Navigation
1. **Design Tokens & Root Layout (`src/app/globals.css`, `src/app/layout.tsx`):**
   - Fix `viewport.themeColor` to `#ffffff`.
   - Update root metadata (`title.default`, `description`, `openGraph`, `twitter`) to DevFlow's **Development-Led Integrated Digital Growth Agency** positioning.
   - Ensure clean White (`#ffffff`) & Sapphire (`#0225dc` / `#1e3a8a`) surface/border tokens without dark-mode `border-white/[0.06]` remnants.
2. **Navigation (`src/components/layout/Navbar.tsx`):**
   - Implement clean 5-item + CTA navigation: **Services** (2-column Mega Menu: **BUILD** + **GROW**), **Work**, **Industries**, **Resources**, **About**, and **Get a Proposal** (`/contact`).
   - Ensure full mobile drawer support with accessible touch targets and keyboard navigation.
3. **Footer (`src/components/layout/Footer.tsx`):**
   - Reorganize into clean, non-spammy columns: **Build (Engineering)**, **Grow (Marketing & Search)**, **Company & Work**, **Resources**, and **Contact / NAP (Ahmedabad)**.
   - Remove redundant/redirected SEO doorway links.

## Phase 2: Homepage Redesign & Core Service Pillars
1. **Homepage (`src/app/page.tsx`, `src/app/HomeClient.tsx`, `src/components/sections/HeroSection.tsx`):**
   - Editorial White & Sapphire Hero: human-sounding headline, outcome-focused subheadline, **Start a Project** + **Explore Our Work** CTAs, clean visual composition (removing heavy particle/snow clutter).
   - **Trust & Capabilities Strip** (verified capabilities, zero fabricated logos/stats).
   - **Build + Grow Pillars** section + **Integrated Growth Loop** (`Build → Attract → Convert → Measure → Improve`).
   - **Selected Work**, **Industries**, **6-Step Process**, **Why DevFlow**, **Insights**, and **Final CTA**.
2. **Service Architecture (`src/data/servicesData.ts`, `src/app/services/`):**
   - Add dedicated, commercially distinct service pages for:
     - `web-development`
     - `ecommerce-development`
     - `erp-crm-development`
     - `digital-marketing`
     - `seo` (comprehensive Technical + On-Page + Local SEO)
     - `geo-aeo` (Answer Engine & Generative Engine Optimization)
     - `performance-marketing`
     - `conversion-optimization`
   - Rewrite existing engineering pages (`software-development`, `saas-development`, `ai-automation`) in clear, human language with AEO answer-first blocks.

## Phase 3: Route Migration, Redirects & SEO/AEO/GEO Infrastructure
1. **Route Consolidation (`next.config.ts`, `src/app/sitemap.ts`):**
   - Add permanent 301 redirects for consolidated routes (`/case-studies` → `/work`, `/case-studies/:slug` → `/work/:slug`, `/expertise` → `/services`, `/technology-stack` → `/technology`, `/services/enterprise-seo` → `/services/seo`, `/services/custom-software-erp` → `/services/erp-crm-development`, `/seo-audit` → `/resources/tools/seo-audit`).
   - Ensure `sitemap.ts` outputs **only** canonical, indexable URLs (zero redirected URLs).
2. **Entity & AI Search (`src/components/SEO/ServerStructuredData.tsx`, `public/llms.txt`, `src/app/robots.ts`):**
   - Update `Organization` and `LocalBusiness`/`ProfessionalService` schemas to reflect DevFlow's Build + Grow services.
   - Update `public/llms.txt` with accurate Development + Marketing positioning and canonical URLs.

## Phase 4: Conversion & Lead Capture System
1. **Server-Side Lead Endpoint (`src/app/api/lead/route.ts`):**
   - Create validated, sanitized, rate-limited API route that forwards verified leads to Formspree (or configured webhook) without exposing private keys.
2. **Contact Page (`src/app/contact/ContactClient.tsx`):**
   - Update service options to cover both **Build** and **Grow** engagements, plus flexible global/INR budget options.
   - Add clear client + server validation, accessible error states, and real confirmation state.
3. **Chatbot (`src/components/ui/AIChatbot.tsx`):**
   - Route chatbot lead intake through `/api/lead`, replace `alert()` with inline error feedback, and update knowledge/quick-replies to reflect Development + Marketing + Work (`/work`).

## Phase 5 & 6: Performance, Responsiveness & Content Polish
- Verify responsive layouts across mobile/tablet/desktop.
- Ensure `prefers-reduced-motion` is respected and heavy background animations are removed/trimmed.
- Update internal links across components so zero links point to redirected URLs.

## Phase 7: Quality Assurance & Verification
- Run `npm run lint`, `npx tsc --noEmit`, `npm run build`.
- Verify all routes, redirects, metadata, structured data, and forms.
- Produce `/docs/DEVFLOW_QA_REPORT.md` with honest `PASS` / `FAIL` / `BLOCKED` / `NOT APPLICABLE` statuses.
