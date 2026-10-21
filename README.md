# Valtara AI — Marketing Website

**Live:** https://valtara.ai  
**Repo:** github.com/blu-geek/valtara-website  
**Deploy:** Vercel  
**Stack:** React + TypeScript + Vite  

## What This Is

The public-facing marketing site for Valtara AI — showcasing the company's four flagship products (Bequesta, FinSyt, Livestockr, Curanatics), advisory services (AI Enablement, AI Governance, AI Transformation), and three interactive in-site prototypes (Valtara Insights, Valt PM Suite, Valt Hospitality Suite).

The site is built for conversion: homepage → services/industries → capability demos → contact/booking CTAs. Each major product section links to its live site or interactive prototype.

## Featured Products

| Product | Market | Status |
|---------|--------|--------|
| **Bequesta** | Estate Planning (Canada) | Live · FSRA-Aware* |
| **FinSyt** | Financial Services (Nigeria/West Africa) | Live & Deployed |
| **Livestockr** | Livestock Processing (Canada) | Live · Payment-Locked Orders |
| **Curanatics** | Mental Health (Across Africa) | Live Platform |

*See [Compliance Note](#compliance-note) below.

## Compliance Note

**FSRA-Aware Badge — Not Yet Legally Validated**

The Bequesta section of this site carries an "FSRA-Aware" badge and claims that AI-generated messages are "kept inside FSRA communication guidelines by design" (`src/data/industries.ts`, `src/sections/Industries.tsx`).

**Status:** This claim is a **design assertion, not an official FSRA certification** (FSRA does not issue compliance badges for third-party tools). The claim has **not yet been formally reviewed by Ontario insurance counsel** as of 2026-10-20.

**Action required before marketing heavily:** Commission a legal memo from an Ontario insurance attorney to validate whether Bequesta's actual guardrails and email generation logic support the claim. If validated, file the memo. If not, soften the claim to "Compliance-Aware" or remove the FSRA-specific language.

**Current state:** Kept as-is pending that review. See [Bequesta Knowledge Base](https://github.com/blu-geek/claude-assistant/blob/main/references/bequesta-linkedin-post-agent-knowledge-base.md) for the authoritative guardrails language.

---

## Build & Deploy

```bash
npm install
npm run dev       # Local dev server
npm run build     # Production build + prerendering
npm run preview   # Preview built site locally
```

Deployed via Vercel — every push to `main` triggers a production build.

## Project Structure

```
src/
├── data/               # Content: flagshipProducts, industries, services, faq, nav
├── pages/              # Page routes (ProductLandingPage, etc.)
├── sections/           # Major homepage sections (Hero, Services, Industries, etc.)
├── components/         # Reusable UI (Button, Card, Modal, GlowCard, etc.)
└── styles/             # Tailwind + custom CSS

public/
├── images/             # Hero, product cards, prototype previews, OG share images
└── ...

scripts/
├── prerender.mjs       # Build-time meta-tag baking for SEO/social
└── ...
```

## Key Features

- **Build-time prerendering:** Every marketing route gets its own `og:title`, `og:image`, `twitter:` meta tags baked into HTML at build time (not runtime) for accurate social/search previews
- **Interactive prototypes:** Three full-featured UI mockups embedded in-site, each with its own sidebar nav and multiple tabs
- **Responsive design:** All sections and prototypes adapt to mobile, tablet, desktop
- **Dark/light mode:** Per-page theme toggle on product landing pages; sitewide dark-default on marketing pages
- **Accessibility:** ARIA labels, semantic HTML, keyboard navigation, reduced-motion support

---

## Questions?

For product questions, contact Francis Ogbogu (founder).  
For site bugs or deployment issues, see the repo's issues.

---

## Original Vite Template Info

(Kept below for reference during local development)

# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)
