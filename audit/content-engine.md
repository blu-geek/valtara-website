# Content engine: /insights

**Goal:** publish short, cited Valtara point-of-view articles that AI answer engines (ChatGPT, Claude, Perplexity) and search can read and quote. G2 (Mar 2026) found 51% of B2B buyers start software research in an AI chatbot. Those crawlers don't run JavaScript, so content they can't see in raw HTML doesn't exist to them.

## How it works

- Articles live in `src/data/insights.json`. Types and helpers live in `src/data/insights.ts`.
- `/insights` (index) and `/insights/:slug` (article) are React pages (`src/pages/InsightsIndexPage.tsx`, `src/pages/InsightArticlePage.tsx`).
- At build time, `scripts/prerender.mjs` writes the full article as semantic HTML inside `<div id="root">` for each published post, plus Article JSON-LD, and appends the URLs to `dist/sitemap.xml`. React replaces that markup on mount, because `main.tsx` uses `createRoot`, not `hydrateRoot`.
- `public/llms.txt` gives LLMs a plain-text map of Valtara, its products, its services, and how to make contact.

## Cadence: one podcast episode becomes one article

Each Cognitive Code episode (https://open.spotify.com/show/5QlCRINKbLxHgqUl51esZe) yields one insights article.

1. **Within 2 days of an episode airing:** pull the transcript. Pick the single claim the episode argues best.
2. **Find the public data behind it.** Look for primary sources first: StatCan, OECD, PMI, analyst press releases, peer-reviewed or institutional research. Use a secondary source only when it is the publisher of record for that figure.
3. **Draft in `insights.json` with `"draft": true`.** Keep it to 5 or 6 short sections and 500 to 900 words. Lead with the number and close on the consequence. Use short declarative sentences and no warm-up opener. Link the episode in the closing section.
4. **Review** with `npm run dev`. Drafts render at `/insights/<slug>` in dev only.
5. **Publish** with the checklist below. Cross-post a LinkedIn summary that links to the article (linkedin-post-drafter skill).

Target: one article per episode, and at least two a month. If no episode airs, write up one data release (for example, the quarterly StatCan business-conditions survey).

## Publish checklist

- [ ] Every statistic has an inline `[text](url)` link, and the same URL appears in `sources`.
- [ ] Every source URL was opened by a person on the day of publishing. The number, date, and wording match the source.
- [ ] No invented client stories, metrics, quotes, or testimonials. Anything about Valtara's own work matches what the site already states.
- [ ] `date` is set to the publish date. `updated` is set if a published post is revised later.
- [ ] `"draft": true` is flipped to `"draft": false`.
- [ ] `npm run build && npm run prerender` passes, and `dist/insights/<slug>/index.html` contains the article text.
- [ ] After deploy: `curl -s https://valtara.ai/insights/<slug>` shows the body text. `https://valtara.ai/sitemap.xml` lists the URL. The Article JSON-LD passes Google's Rich Results Test.

## Seeded drafts (not yet published)

| Slug | Status | Notes |
|------|--------|-------|
| `why-ai-pilots-stall-before-production` | draft | Gartner July 2024 prediction; CPMAI via PMI. The PMI blog URL returned 403 to automated fetch, so check it in a browser before publishing. |
| `canadian-smes-ai-adoption-2026` | draft | StatCan Q2 2026 (19.2%), The Logic (2025 doubling to 12.2%), FSC "AI in Action: SMEs". |

## Known limits and follow-ups

- **The homepage and other marketing routes still ship an empty `#root`.** Prerendering their bodies is a separate task. Those pages are built from many components, so static HTML for them needs a real SSR or render-to-string build step (for example, Vite SSR plus `react-dom/server` run in Node at build time), not hand-mirrored markup.
- **Drafts are stripped from production builds.** Added on `refresh/integrated`: a `strip-draft-insights` plugin in `vite.config.ts` drops `draft: true` entries from `insights.json` before bundling, so draft text no longer ships in the public JS. `npm run dev` still shows drafts for review. Still keep anything confidential out of `insights.json` (it is in the git repo).
- **Nav:** `/insights` is not linked from the nav or footer yet. Add it once the first post is live.
- **Static markup is duplicated by hand.** The prerender's HTML mirrors the two React pages. If the page layout changes, update `insightsIndexBody()` and `insightArticleBody()` in `scripts/prerender.mjs` to match.
