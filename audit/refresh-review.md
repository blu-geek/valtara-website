# valtara.ai Refresh: Before → After Review

*Prepared 2026-11-17 on branch `refresh/integrated`. Not pushed, not deployed. `main` (857e355) is still what's live.*

## Summary

Four parallel workstreams (audit items 3, 4, 5, 7) are merged into one branch and validated together. The build, prerender and lint all pass. In a real browser there are no console errors, no broken internal links or anchors, and no link to the offline HR demo anywhere in the built site.

**What changes for a visitor:**
- The homepage is shorter (15 → 13 sections; one is hidden until a case study is verified) and tells a clearer story.
- A new **Start Here** section offers a fixed-scope Readiness Diagnostic and a 30-day Pilot, both linking to enablement.valtara.ai.
- Claims a buyer couldn't verify are softened.
- A crawlable **/insights** section and `llms.txt` are in place for AI answer engines.

**Blocking for ship:** nothing technical. The open items are your decisions (bottom of this file). Until you rule on them, the site keeps the current softened wording. There are no prices, no case studies and no articles live.

## Homepage sections: before → after

| # | Before (live `main`) | After (`refresh/integrated`) | Change |
|---|---|---|---|
| 1 | Hero | Hero | Unchanged (audit items 1/2 out of scope) |
| 2 | InnovativeSolutions | — | Removed (duplicated Services/EnterpriseAnalytics); component deleted |
| 3 | Services ("Beyond Software — AI Done Right") | Services | CPMAI "industry standard" softened |
| 4 | — | **Start Here: Two Fixed-Scope Ways to Begin** (`#start-here`) | New: Diagnostic + 30-day Pilot, CTA to enablement.valtara.ai, no prices |
| 5 | EnablementTestimonial | EnablementTestimonial | Unchanged |
| 6 | FlagshipProducts | FlagshipProducts (`#products`) | Anchor added; "serving its own market" → "built for its own market"; FinSyt/Livestockr badges softened |
| 7 | — | **Case Studies teaser** (`#case-studies`) | New, renders nothing until a case study is `verified: true` |
| 8 | Industries | — | Off the homepage (files kept, nothing imports them) |
| 9 | EnterpriseAnalytics | ProductSuites: "Agents We've Built" | Marquee (6 cards rendered twice) → static 3-card grid: Omni, IntelliDoc, Fleet |
| 10 | ProductSuites: "More We Can Build" (marquee) | EnterpriseAnalytics: "What We Build" | Reworded heading |
| 11 | ThinkBuildShip | ThinkBuildShip | Unchanged |
| 12 | WhyWeDiffer | WhyWeDiffer | Unchanged |
| 13 | FeatureGrid | — | Removed; component deleted |
| 14 | Testimonial | Testimonial | Unchanged |
| 15 | CtaBlock ("Unlock AI's Potential") | CtaBlock ("Bring Us the Problem") | Buzzword copy replaced with plain next steps |
| 16 | Faq ("Grow Smarter with AI") | Faq ("Common Questions") | Heading copy; CPMAI answer softened |
| 17 | Contact | Contact | Unchanged |

**Navigation:** Services → **Advisory** (new item "Readiness Diagnostic & Pilot" → `/#start-here`), Discover → **Products**, Explore → **Resources**. **Footer:** "Software"/"Industries" → "Demos"/"Products", plus an "AI Readiness Intake" link.

## Claims changed (before → after)

| Where | Before | After |
|---|---|---|
| Trust strip (every page) | "Hosted on AWS and Google Cloud — SOC 2 Type II and ISO 27001 certified infrastructure." | "Built on enterprise cloud infrastructure from providers including AWS and Google Cloud." |
| FinSyt card | "Live, production-deployed KYC … for banks and MFBs" / badge "Live & Deployed" | "KYC … built for banks and MFBs" / badge "Live Platform" |
| Livestockr badge | "CFIA Traceability" | "CFIA Traceability Support" |
| Flagship intro | "…a full standalone platform serving its own market." | "…built for its own market." |
| IntelliDoc (/demos, homepage card) | "A comprehensive 100% on-prem document intelligence … compliant AI assistance … Enterprise-ready" / "deployed fully on-prem" | "On-prem-deployable document intelligence with governed AI assistance … SharePoint integration and RBAC" / "with an on-prem deployment option" |
| Services + FAQ | "CPMAI — the industry standard for AI project management" / "the industry-standard lifecycle" | "a widely used methodology for AI project management" / "a widely used lifecycle for AI projects" |
| /demos intro | "Ten functional prototypes and reference builds…" (HR demo is offline) | "Functional prototypes and reference builds…" (count-free) |
| Homepage demo grid | (new copy from catalogue) "…agents and automations Valtara builds for clients" | "…Valtara can build for you" (no implied client roster) |
| HR Suite | Linked to hr-suite.valtara.ai (times out) | Shown on /demos as "Demo temporarily offline" with "Ask us for a walkthrough". The URL is blanked in code so it doesn't ship. |
| Industries section (FinSyt CBN, Curanatics NDPR/GDPR, Livestockr Halal, IntelliDoc on-prem) | Absolute compliance wording | Softened in `industries.ts`, but **moot**: the section is no longer rendered anywhere |
| llms.txt (new) | (draft said "across Africa. Verified clinicians") | "built for Africa. Clinician network" (matches the unverified status in the claims register) |

Full register with evidence needed per claim: `audit/claims-register.md`.

## New capabilities

- **Start Here offers.** Two fixed-scope cards (`src/data/entryOffers.ts`, `src/sections/EntryOffers.tsx`). With no price set, the price field shows "Fixed scope · fixed fee".
- **Case-study system.** `/case-studies/:slug` and a homepage teaser. Four drafts (Bequesta, Livestockr, FinSyt, Curanatics), all TODO and `verified: false`. They 404 or render nothing until you verify one.
- **Insights.** `/insights` index and `/insights/:slug` articles from `src/data/insights.json`. Static HTML for article bodies is generated at build time so crawlers can read them, with sitemap entries and Article JSON-LD. Two sourced drafts are in place. Drafts are now **stripped from the production JS bundle** (fix added in integration).
- **`/llms.txt`.** A plain-text site summary for AI crawlers, served as `text/plain` (header set in vercel.json).
- **Claims register** (`audit/claims-register.md`) and **content-engine playbook** (`audit/content-engine.md`).

## Validation (run independently on the merged branch)

| Check | Result | Evidence |
|---|---|---|
| `npm run build` (tsc -b + vite) | PASS | built clean |
| `npm run prerender` | PASS | 9 routes prerendered incl. `/insights`; sitemap appended |
| `npm run lint` | PASS | eslint, 0 problems |
| Homepage at 1440px | PASS | `audit/screenshots/integrated-home-1440.png` |
| Homepage at iPhone 13 | PASS, no horizontal overflow (scrollWidth − innerWidth = 0) | `audit/screenshots/integrated-home-iphone13.png`, `…-iphone13-viewport.png` |
| Section order | PASS | Hero → Services → Start Here → EnablementTestimonial → Products → Agents We've Built → What We Build → Think/Build/Ship → WhyWeDiffer → Testimonial → CTA → FAQ → Contact (13 rendered `<section>`s; case-study teaser hidden) |
| Internal links (nav menus opened, footer, /, /demos, /insights, a solution and a product page) | PASS | 0 render the 404 page; every `/#anchor` target exists (services-enablement, start-here, services-governance, services-transformation, products, ai-suites, enterprise-ai, predictive-analytics, testimonials, contact) |
| No hr-suite.valtara.ai in dist | PASS | `grep -r hr-suite dist` → no matches; 0 `a[href*=hr-suite]` on rendered pages |
| No duplicate demo cards | PASS | homepage grid = Omni, IntelliDoc, Fleet (3 unique; marquee duplication gone) |
| `/insights` empty state | PASS | "The first articles are in review…" + podcast link |
| `/case-studies/bequesta` | PASS (404) | draft, `verified: false` |
| `/insights/<draft-slug>` | PASS (404) | drafts excluded in production |
| Draft article text in dist | PASS | not found in any dist file after strip plugin |
| `/llms.txt` | PASS | served 200 `text/plain`; dist file is ASCII text |
| `sitemap.xml` | PASS | parses as valid XML; 9 URLs incl. `/insights`, no drafts |
| Browser console errors | PASS | 0 errors / page errors across all visited pages |

## Fabrication sweep (`git diff main...refresh/integrated`)

Every new number, client name, certification or price introduced by the four branches:

- **Prices:** none. `price: undefined` on both offers.
- **Client names:** none new. Case-study `client` fields are all `TODO`.
- **Certifications:** none new. One removed (SOC 2 / ISO 27001 in the trust strip).
- **Numbers in site copy:** "2 weeks" (diagnostic), "30 days" (pilot), "six readiness dimensions" (diagnostic scope). These are scope definitions, not results. "Six dimensions" assumes a scoring method you currently apply by hand (see decisions).
- **Statistics (Gartner 30%; StatCan 19.2% / 6.1% / 12.2% / 27.8% / 19.9% / sector figures / 40.0% / 13.4% / 10.6%; FSC 12.2%–71%, BDC 39%/66%, SMEs 99.8% / 63.7%):** all sit in the two **draft** articles, each with an inline source link, and none are published. The PMI link returned 403 to automated fetch. The StatCan Q2 2026 release was not re-verified here, so open every link before publishing.
- **Implied-client wording fixed in integration:** "Valtara builds for clients" → "Valtara can build for you"; llms.txt "Verified clinicians" / "across Africa" → "Clinician network" / "built for Africa".
- **Founder name in llms.txt:** "Founder: Francis Ogbogu". This is accurate, and whether to publish it is your call (below).

Nothing unsupported remains in rendered copy beyond claims that were **already live** and are logged in the claims register for your decision.

## Known residual issues (not in scope for this refresh)

- **The homepage body is still client-rendered.** AI crawlers that don't run JavaScript see an empty `#root` on `/` and the other marketing routes. Only `/insights` pages get prerendered body HTML, plus head/meta for the rest. Fixing it needs a real SSR/render-to-string build step.
- **The hero copy is unchanged.** Audit items 1, 2 and 6 were not part of this refresh.
- **On mobile, the cookie banner and the "Hi! I am Valt" chat bubble together cover most of the first screen** (see the iPhone viewport screenshot). Unchanged.
- **The Industries section files are dead code** (`src/sections/Industries.tsx`, `src/data/industries.ts`). They are kept because the claims register references them.
- **`/insights` is not in the nav or footer yet**, by design until the first post is live.
- **The /demos meta description still lists "HR"** among demo areas. The HR row is still shown on the page with an offline badge, so this is accurate but worth revisiting if HR stays down.

## Francis decides (consolidated from all four branches)

**Offers**
- [ ] Prices for the AI Readiness Diagnostic and the 30-day Pilot, or keep both proposal-only ("Fixed scope · fixed fee").
- [ ] Confirm you're OK running the diagnostic's six-dimension scoring by hand until the diagnostic tool is built.
- [ ] Confirm the Pilot's scope (one use case, success measures day one, go/no-go) matches the AI-First Enablement service catalog.

**Proof and claims**
- [ ] Get written permission plus engagement evidence for all three testimonials: Ernesto Mateo / Sorelle, James Lockwood / EasyRent Autos, and Christy Ike / Chrazen Financials, including Christy's "full day → an hour" figure. Remove any that can't be backed.
- [ ] Hosting: which provider each property runs on, and whether Google Cloud is used at all. If not, drop GCP from the trust strip and its logo.
- [ ] FinSyt: any bank or MFB actually in production? If yes, and with permission, it becomes a case study.
- [ ] Commission the Ontario insurance counsel memo on Bequesta's FSRA claims. "FSRA-Aware" stays on legal hold until then.
- [ ] Curanatics: the clinician credential-verification process, which six languages, and which countries it's live in.
- [ ] What "OCAS Principle" (Livestockr badge) means. Define it or drop it.
- [ ] Real facts for the four case-study drafts (client, problem, approach, measured results with source, permission to name). Then set `verified: true` and add the route to `scripts/prerender.mjs`.

**Content**
- [ ] Publish the two draft articles: open the Gartner, PMI (blocked automated fetch), StatCan, The Logic and FSC links in a browser first, then set `draft: false`.
- [ ] Add `/insights` to the nav/footer when the first post is live.
- [ ] Confirm `llms.txt` can publicly name you ("Founder: Francis Ogbogu") and link the enablement.valtara.ai intake.

**Ship**
- [ ] Review the screenshots and this report, then merge `refresh/integrated` → `main` yourself. A push to main deploys to production.
