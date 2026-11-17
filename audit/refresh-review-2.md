# Refresh review — round 2 (hero, crawl, mobile)

*Branch: `refresh/integrated-2` (base `refresh/integrated` c322285). Reviewed 2026-11-17. Not pushed, not deployed.*

## Summary

- **Merged cleanly.** `refresh/crawl` (b99fe21), then `refresh/hero` (5af6df0), then `refresh/mobile` (24a71bc), all `--no-ff`. There were no textual conflicts. The overlaps the brief expected (prerender `/` meta, MarketingLayout, vercel.json, package.json) fell on separate hunks, and each branch's version survives intact.
- **Six integration fixes.**
  - Hero height is now `min-h-svh` with a flow layout.
  - The Settings panel starts with Analytics and Marketing unticked.
  - The footer has a "Cookie settings" link that reopens the panel.
  - "Book a Demo" is now "Book a 30-min call" everywhere.
  - The trust line no longer says "4 live products".
  - `engines.node >=20.19` is added.
- **Validation passed 40/40 in Playwright** (Chromium, run against `vite preview`). `build`, `prerender` and `lint` are clean. All 9 public routes now ship real text to crawlers (before: an empty `#root`).
- **Nothing blocks a preview deploy.** Before merging to main, Francis must decide the "Francis decides" items at the end, confirm the Node version in Vercel, and check a Vercel preview.

## Before → after

| Area | Before (`refresh/integrated`) | After (`refresh/integrated-2`) |
|---|---|---|
| Hero H1 | "Unleashing the Power of AI" (client-rendered only) | "Governed AI agents, from readiness to production." Present in the static HTML of `dist/index.html`. "Unleashing the Power of AI" appears nowhere in `dist/` (it remains only in `audit/site-audit.md` as history). |
| Hero CTAs | "Book a Demo" | Primary "Start with a Readiness Diagnostic" → `/#start-here`; secondary "Book a 30-min call" → Calendly. Nav, CtaBlock, SolutionPage and llms.txt now use the same label. |
| Hero layout | `h-screen` + `absolute bottom-16` (content can sit under the iOS Safari toolbar or get clipped) | `min-h-[100vh]`, with `min-h-svh` where `svh` is supported. Content is in normal flow, pinned to the bottom by flex. Bottom padding: `pb-20` on phones, `md:pb-44` on tablets, `lg:pb-16`. |
| Homepage meta | Old title and description | "Valtara AI \| Governed AI for Regulated Canadian Businesses" + matching description (index.html and the `/` entry in PAGES). |

Crawler-visible text bytes per route (body text with tags and scripts stripped, from `dist/`):

| Route | Before | After |
|---|---|---|
| `/` | 1 B | 12,558 B (+ JSON-LD: Organization, 3× Service, FAQPage) |
| `/demos` | 1 B | 4,120 B |
| `/solutions/enterprise-ai` | 1 B | 2,543 B |
| `/solutions/workflow-automation` | 1 B | 2,320 B |
| `/solutions/predictive-analytics` | 1 B | 2,586 B |
| `/products/insights` | 1 B | 1,911 B |
| `/products/pm` | 1 B | 2,039 B |
| `/products/hospitality` | 1 B | 1,811 B |
| `/insights` | 394 B | 747 B |
| `spa.html` (rewrite fallback) | — | 1 B (empty by design: it serves `/suites/*` and unknown paths) |

**Mobile first screen (measured, cookie bar showing)**

| Viewport | H1 (top–bottom px) | CTAs | Cookie bar / card | Overlap |
|---|---|---|---|---|
| 390×664 (iPhone 13 visible area) | 158–290 | 418–462, 474–520 | 607–664 | none; hero fits exactly (664px) |
| 375×667 (iPhone SE) | 152–328 | 480–524, 536–582 | 610–667 | none; the trust line sits behind the bar (allowed) |
| 768×1024 (tablet, card) | 504–654 | 759–803 | card 874–1008 | none. Before the `md:pb-44` fix the card covered the CTAs (CTAs 871–915 vs card 874–1008); that is now fixed. |
| 1024×768 | 228–510 | 615–659 | card 618–752, x 628–1008 | none (the card is right of the CTAs) |
| 820×1180 | 660–810 | 915–959 | card 1030–1164 | none |
| 1440×900 | 360–642 | 747–791 | card 750–884, x 1044–1424 | none (the card is right of the CTAs) |

**Consent behaviour**

| | Before | After |
|---|---|---|
| Chat widget | Loaded with marketing consent (the round-1 fix) | Marketing consent **and** intent (scroll > 50% of the viewport, or 20 s). Phones: greeting bubble suppressed. |
| Settings defaults | Analytics + Marketing pre-ticked | Both unticked until the visitor opts in. A returning visitor sees their stored choice. |
| Withdrawal | Only by clearing storage | Footer → "Cookie settings" reopens the panel with the current choice. Withdrawing a category reloads the page so GA4 and the chat are not running. |
| Banner | Large banner | 57px bottom bar on phones, compact card from md up. Reject and Accept look identical. |

## Validation (run independently, not taken from the branch reports)

| Check | Result | Evidence |
|---|---|---|
| `npm run build` (tsc + client + SSR bundle) | PASS | Node 20.20.2; client + `dist-ssr/entry-server.js` built |
| `npm run prerender` | PASS | 9 routes prerendered; `sitemap: 9 URL(s)` |
| `npm run lint` | PASS | 0 problems |
| Console / hydration: `/`, `/demos`, `/solutions/enterprise-ai`, `/products/pm`, `/insights`, `/suites/pm`, unknown path | PASS (7/7) | 0 console errors, 0 `#418/#423/#425` or "did not match" |
| Same for `/suites/pm` + unknown path served via `spa.html` (Vercel rewrite simulated) | PASS (2/2) | 0 errors |
| `/suites/pm` shows no homepage text | PASS | Body starts "Valt PM Suite · LIVE PROTOTYPE" |
| Unknown path → NotFound | PASS | h1 "Page not found" (both preview fallback and spa.html) |
| Nav opens (desktop dropdown + mobile hamburger) | PASS | Advisory dropdown visible; mobile `aria-expanded=true` |
| Nav CTA label fits | PASS | "Book a 30-min call"; at 768px nav scrollWidth = clientWidth (734), CTA 44px tall (no wrap) |
| FAQ toggles | PASS | `aria-expanded` false → true |
| Start Here CTA scrolls | PASS | `#start-here` top = 0px after click |
| Hero vs cookie bar, 6 viewports | PASS | See table above |
| Fresh visit: no tracker requests | PASS | 0 requests to leadconnectorhq / msgsndr / googletagmanager at 390, 375, 768, 820, 1024, 1440 |
| Fresh Settings unticked | PASS | `[essential, analytics, marketing] = [true, false, false]` |
| Reject → scroll + 21 s | PASS | 0 tracker requests, 0 `<chat-widget>` |
| Accept → GA immediately, chat waits | PASS | At 3 s at the top: 1 GA request, 0 chat requests |
| Accept → chat after scroll (mobile), greeting suppressed | PASS | 17 chat requests after scrolling; `showPrompt=false, enableRevisitMessage=false`; no greeting text in the shadow DOM |
| Accept → chat after 20 s timer (desktop, no scroll) | PASS | 0 chat requests at 5 s, 18 at 22 s |
| Footer Cookie settings reopens with current choice | PASS | After Accept: `[true, true, true]`; after Reject: `[true, false, false]` |
| Withdraw marketing via footer | PASS | Stored `{"analytics":true,"marketing":false}`, page reloads, 0 chat requests after scroll + 21 s, no re-prompt; reopening shows `[true, true, false]`; Cancel closes fully |
| JS-off: H1, "Start Here", CTAs, product names, trust line, footer link in `dist/index.html` | PASS | All present in the static markup |
| JS-off: FAQ answers | PASS | 5/5 answers in the static HTML (hidden, not removed) |
| JSON-LD parses | PASS | Every `ld+json` block on every route passes `json.loads`; home has Organization, `@graph` of 3 Service, and FAQPage |
| Sitemap | PASS | `xmllint` valid; 9 `<loc>` entries = the 9 prerendered routes (the build fails on a mismatch) |
| `/llms.txt` | PASS | Plain ASCII; preview serves `text/plain`, and vercel.json forces `text/plain; charset=utf-8` |

Screenshots: `audit/screenshots/r2-mobile-fresh.png`, `r2-se-fresh.png`, `r2-desktop-fresh.png`, `r2-mobile-after-accept.png`, `r2-mobile-after-accept-scrolled.png`.

**Test limits.** These runs used Chromium with iPhone emulation. Real WebKit and iOS Safari toolbar behaviour was not available. `svh` is supported in Safari 15.4+, but the toolbar fit should still be checked on a phone using the Vercel preview.

## Conflicts and resolutions

There were no git conflicts. These are the semantic overlaps and how each was checked:

| Overlap | Resolution |
|---|---|
| `scripts/prerender.mjs` `/` meta (crawl rewrote the file; hero changed the `/` entry) | Hero's title and description survive in PAGES, and `dist/index.html` carries them. The route list and the PAGES check still pass. |
| `MarketingLayout.tsx` ClientOnly wrapper vs mobile's banner and scripts changes | Mobile only touched the two components, so the ClientOnly wrapper stays. The banner and scripts still read storage only in effects, so they are safe under SSR. |
| `vercel.json` | Crawl's `/spa.html` rewrite kept. No other branch touched it. |
| `package.json` | Crawl's SSR build script kept, and `engines` added (see below). |
| Mobile banner comment referencing the old "Book a Demo" hero CTA | Comment updated. Also re-measured against the new hero (fix a). |

## Integration fixes made on this branch

1. **Hero height and spacing** (`src/sections/Hero.tsx`)
   - `relative flex min-h-[100vh] … supports-[min-height:100svh]:min-h-svh`.
   - Content moved out of `absolute bottom-16` into normal flow: `pt-24 pb-20 sm:pb-16 md:pb-44 lg:pb-16`.
   - The section can grow instead of clipping on short screens.
   - `md:pb-44` fixes a tablet overlap that the branch did not test (768–1023px, where the bottom-right card and the left-aligned CTAs share a band).
2. **Consent defaults and withdrawal**
   - New `src/components/cookieConsent.ts` holds the storage key, `readStoredConsent()`, `openCookieSettings()` and the reopen event.
   - The banner starts with `{analytics: false, marketing: false}` and loads any stored choice in an effect.
   - The banner listens for the reopen event. Saving a choice that withdraws a category reloads the page.
   - The footer "Navigate" column has a "Cookie settings" button (an onClick handler only, so the SSR markup is unchanged and there is no hydration diff).
3. **CTA label.** `navCta.label` is now "Book a 30-min call". CtaBlock and SolutionPage now render `navCta` instead of a hard-coded "Book a Demo". The llms.txt link was renamed to match.
4. **Trust line.** "4 live products" became "4 products live or launching". Variant C's subhead changed from "our own four live products" to "our own four products". (See Fabrication.)
5. **`"engines": {"node": ">=20.19"}`** added to package.json.

## Fabrication sweep (`git diff refresh/integrated...refresh/integrated-2`)

| New claim | Verdict |
|---|---|
| "Based in Saskatchewan" | True (README / work context). |
| "Human-in-the-loop by design" | A design principle already used across the site. Kept. |
| "4 live products" | **Not accurate. Changed.** In `flagshipProducts.ts`, Bequesta, FinSyt and Curanatics carry "Live Platform", but Livestockr does not. The new wording "4 products live or launching" mirrors the Live Products section's own approved copy ("live or launching now"). |
| "two-week readiness diagnostic", "30-day pilot" | Match `entryOffers.ts` (2 weeks / 30 days). |
| "CPMAI lifecycle" | A methodology claim already on the site (Services, ThinkBuildShip, llms.txt), not a certification. Its use in the hero is a Francis decision. |
| "For regulated Canadian businesses" (eyebrow, meta title) | Positioning, not a factual claim, but it narrows the audience. FinSyt and Curanatics serve Nigeria and Africa. Francis decides. |
| Variant B: "Most Canadian businesses haven't adopted AI" (~81%, StatCan Q2 2026, cited only in a code comment) | **Inactive.** Needs a verifiable citation before use. |
| Variant C: "our own four live products" | **Fixed** to "four products" (inactive variant). |
| Service / FAQPage JSON-LD | Built only from rendered copy (`services.ts`, `faq.ts`). No ratings, prices, certifications or reviews. OK. |
| Cookie panel text, "Cookie settings" | Functional copy, no claims. |
| Prices, clients, certifications, metrics | None added. |

## Residual issues

- **Live-status badges.** `flagshipProducts.ts` badges Bequesta "Live Platform", but internal context lists Bequesta as early-adopter testing. This is a round-1 item; Francis should confirm it.
- **Greeting suppression depends on GHL internals.** Mobile suppression sets `showPrompt` and `enableRevisitMessage` on the `<chat-widget>` element. These are GHL's undocumented property names and may break silently if the widget changes. The durable fix is the GHL dashboard toggle.
- **Withdrawal uses a full page reload.** This is the trade-off for not being able to unload GA4 or the chat cleanly. The GA `_ga` cookies and GHL localStorage keys that are already set are not deleted. The cookie policy should say how to clear them, or a cleanup step can be added later.
- **Nav fit at 768px is exact** (734/734px). A longer CTA label or another top-level menu would overflow at the md breakpoint.
- **Hero on iPhone SE.** At 375×667 the hero is 726px tall, so the trust line is below the fold and behind the cookie bar until consent is given. The H1 and CTAs are fully visible.
- **Branch screenshots.** `audit/screenshots/hero-*.png` and `mobile-*.png` from the branch agents show pre-integration states. The `r2-*` files are current.

## Francis decides (round 2)

1. **Hero variant.** A (governed, active), B (start small) or C (outcomes).
2. **"Agents" wording in the H1.** Is "AI agents" the promise you want to lead with, given that most offers are advisory or diagnostic?
3. **CPMAI in the hero subhead.** Keep it, or move it below the fold? Buyers may not know the acronym.
4. **Variant B** cannot go live until the "most Canadian businesses haven't adopted AI" statistic has a cited, current source.
5. **GHL dashboard.** Turn off "show prompt" (greeting) for mobile, or for all devices, in the LeadConnector widget settings, so suppression doesn't depend on internal property names.
6. **Chat vs consent trade-off.** Visitors who reject (or never accept) marketing cookies get no live chat. The alternatives are a consent-free "Chat with us" button that loads the widget on click, or accepting the trade-off.
7. **Vercel Node version.** Confirm that Project Settings → General → Node.js Version is 20.x (≥ 20.19) or 22.x. `engines` is now set, but the dashboard setting should agree.
8. **Preview before main.** Push `refresh/integrated-2` as a branch for a Vercel preview deploy. Then check on a real iPhone (Safari toolbar, cookie bar, chat after Accept) before merging to main, since a merge to main deploys to production.
9. **Trust line wording.** "4 products live or launching". Or, once Livestockr is live, revert to "4 live products".
