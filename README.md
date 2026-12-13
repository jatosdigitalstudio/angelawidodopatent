# Angela Widodo Patent

Official bilingual (`en` primary + `id`) website for **Angela Widodo Patent** (`https://angelawidodopatent.com`), built with Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, and Lenis smooth scroll, and engineered for **SEO, GEO (Generative Engine Optimization), and AEO (Answer Engine Optimization)**.

## Tech Stack
- **Framework:** Next.js 15 (App Router, Static & SSG pre-rendering) + TypeScript
- **Styling:** Tailwind CSS v4 + `EB Garamond` & `Plus Jakarta Sans` (`next/font/google`)
- **Motion:** Framer Motion + Lenis Smooth Scroll + session-once circular A&W emblem loader
- **Architecture:** Strict Server / Client component separation with shared bilingual views

## Bilingual Routes & SEO / GEO / AEO
- **English (Default):** `/`, `/services`, `/services/[slug]`, `/ip-guide`, `/articles`, `/articles/[slug]`, `/team`, `/faq`, `/contact`
- **Indonesian:** `/id`, `/id/services`, `/id/services/[slug]`, `/id/ip-guide`, `/id/articles`, `/id/articles/[slug]`, `/id/team`, `/id/faq`, `/id/contact`
- **Discovery & AI Engines:** `/robots.txt`, `/sitemap.xml`, `/llms.txt`, `/llms-full.txt`, bilingual `hreflang` (`en`, `id`, `x-default`), and JSON-LD (`LegalService`, `ProfessionalService`, `Person`, `Service`, `Article`, `FAQPage`, `BreadcrumbList`).

## Local Development
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run typecheck
npm run build
npm run start
```
