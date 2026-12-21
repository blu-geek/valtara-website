// Build-time static rendering entry. Never shipped to the browser.
//
// `npm run build` compiles this with `vite build --ssr` into dist-ssr/, and
// scripts/prerender.mjs imports it in plain Node (no browser, no Chromium)
// to render every public marketing route to HTML. That HTML goes inside
// <div id="root"> of each route's dist/<route>/index.html, so crawlers that
// don't run JS (GPTBot, ClaudeBot, PerplexityBot, social unfurlers) read the
// same content visitors see, and src/main.tsx hydrates it in the browser.
//
// Rules for components rendered here (anything under MarketingLayout):
// no window/document/localStorage access during render, no Date.now() or
// random values in output. Browser-only UI goes in useEffect or inside
// <ClientOnly>.
import { StrictMode } from 'react'
import { prerender } from 'react-dom/static'
import { StaticRouter } from 'react-router-dom'
import { AppRoutes } from './App'
import { enterpriseSolutions } from './data/innovativeSolutions'
import { prototypeLandings } from './data/prototypeLandings'
import { publishedCaseStudies } from './data/caseStudies'
import { publishedInsights } from './data/insights'
import { legalDocs, legalPath } from './data/legal'

// Every public route the app can render, derived from the same data the
// pages use. prerender.mjs renders each one and builds the sitemap from it,
// so adding a solution, product, case study, or published insight to its
// data file is enough for it to be prerendered and listed.
export const publicRoutes: string[] = [
  '/',
  '/demos',
  '/sample-readiness-brief',
  '/contact',
  '/faq',
  '/legal',
  ...legalDocs.map((doc) => legalPath(doc.slug)),
  '/solutions/private-ai',
  ...enterpriseSolutions
    .filter((solution) => solution.id)
    .map((solution) => `/solutions/${solution.id}`),
  ...prototypeLandings.map((landing) => `/products/${landing.slug}`),
  ...publishedCaseStudies.map((study) => `/case-studies/${study.slug}`),
  '/insights',
  ...publishedInsights.map((insight) => `/insights/${insight.slug}`),
]

// prerender (unlike renderToString) waits for every Suspense boundary to
// resolve, so the lazy /insights pages render in full rather than as their
// "Loading…" fallback. Web-streams flavour; Node 18+ has Response built in.
export async function render(url: string): Promise<string> {
  const { prelude } = await prerender(
    <StrictMode>
      <StaticRouter location={url}>
        <AppRoutes />
      </StaticRouter>
    </StrictMode>,
  )
  return new Response(prelude).text()
}
