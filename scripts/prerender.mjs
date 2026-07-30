// Prerenders static HTML for every public marketing route so social
// crawlers (LinkedIn, X, Facebook, Slack) get correct per-page title,
// description, and image — those crawlers don't execute JS, so without
// this every shared URL fell back to whatever vercel.json's catch-all
// rewrite serves (dist/index.html — the homepage's tags, always).
//
// This mirrors each route's useMeta() call (see src/pages/*.tsx and
// src/data/{innovativeSolutions,prototypeLandings}.ts) as a static table
// below, rather than booting a real browser to read them out of the DOM —
// a prior version did that via Playwright + `vite preview`, but Vercel's
// build container has no OS-level shared libraries for Chromium to launch
// (no apt/root access to install them), so that approach only ever worked
// locally. This version has zero runtime dependencies beyond Node itself,
// so it can't fail that way. Keep this table in sync with the source
// useMeta() calls per the contract noted in src/hooks/useMeta.ts.
//
// Runs as part of `npm run build` (see package.json) — Vercel's static
// file serving checks the filesystem before applying vercel.json's SPA
// rewrite, so these prerendered files take priority for their exact paths;
// every other path (prototypes, unknown routes) still falls through to the
// client-rendered index.html as before.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)))
const DIST = join(ROOT, 'dist')
const TEMPLATE_PATH = join(DIST, 'index.html')

const SITE_URL = 'https://valtara.ai'
const DEFAULT_IMAGE = '/og-image.jpg'

const PAGES = [
  {
    route: '/',
    title: 'Valtara AI | Enterprise AI Solutions & Automation Platform',
    description:
      "Transform your business with Valtara's enterprise AI solutions. Streamline operations, enhance productivity, and drive growth with intelligent automation.",
  },
  {
    route: '/demos',
    title: 'Capability Demos | Valtara AI',
    description:
      'Explore the full collection of Valtara AI capability demos — functional prototypes and reference builds across HR, legal, hospitality, real estate, fleet, document intelligence, and more.',
    image: '/images/og/demos.jpg',
  },
  {
    route: '/solutions/enterprise-ai',
    title: 'Enterprise AI | Valtara AI',
    description:
      'Production-grade AI wired into your CRM, ERP, and data stack — governed, logged, and access-controlled from day one.',
    image: '/images/og/enterprise-ai.jpg',
  },
  {
    route: '/solutions/workflow-automation',
    title: 'Workflow Automation | Valtara AI',
    description:
      'Automate the repetitive steps and keep humans on the judgment calls — with approval gates, exception routing, and full visibility.',
    image: '/images/og/workflow-automation.jpg',
  },
  {
    route: '/solutions/predictive-analytics',
    title: 'Predictive Analytics | Valtara AI',
    description:
      'Forecasts, anomaly flags, and drift monitoring built on your own historical data — with stated confidence, not false precision.',
    image: '/images/og/predictive-analytics.jpg',
  },
  {
    route: '/products/insights',
    title: 'Valtara Insights | Valtara AI',
    description:
      'Valtara Insights pulls posts, engagement, and audience data from every channel into one dashboard, so you stop guessing what worked and start acting on what the numbers actually show.',
    image: '/images/suites/insights.webp',
  },
  {
    route: '/products/pm',
    title: 'Valt PM Suite | Valtara AI',
    description:
      'Valt PM Suite is a drag-and-drop project board that watches your work-in-progress column and flags when it is overloaded, alongside the workload and completion analytics that explain why.',
    image: '/images/suites/pm.webp',
  },
  {
    route: '/products/hospitality',
    title: 'Valt Hospitality Suite | Valtara AI',
    description:
      'Valt Hospitality Suite runs a live room grid where a single click cycles a room through its status, while a demand dial repricing every room in real time and analytics show exactly where the revenue is coming from.',
    image: '/images/suites/hospitality.webp',
  },
]

function replaceTag(html, matcher, tag) {
  if (!tag) return html
  if (matcher.test(html)) return html.replace(matcher, tag)
  // Tag didn't exist in the template (e.g. a route-specific addition) —
  // insert just before </head>.
  return html.replace('</head>', `    ${tag}\n  </head>`)
}

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function metaFor(page) {
  const url = `${SITE_URL}${page.route}`
  const imageUrl = `${SITE_URL}${page.image ?? DEFAULT_IMAGE}`
  const title = escapeHtml(page.title)
  const description = page.description ? escapeHtml(page.description) : null

  return {
    title,
    description: description
      ? `<meta name="description" content="${description}">`
      : null,
    robots: `<meta name="robots" content="index, follow">`,
    canonical: `<link rel="canonical" href="${url}">`,
    ogTitle: `<meta property="og:title" content="${title}">`,
    ogDescription: description
      ? `<meta property="og:description" content="${description}">`
      : null,
    ogUrl: `<meta property="og:url" content="${url}">`,
    ogImage: `<meta property="og:image" content="${imageUrl}">`,
    twitterTitle: `<meta name="twitter:title" content="${title}">`,
    twitterDescription: description
      ? `<meta name="twitter:description" content="${description}">`
      : null,
    twitterImage: `<meta name="twitter:image" content="${imageUrl}">`,
  }
}

function renderPage(template, head) {
  let out = template
  out = out.replace(/<title>.*?<\/title>/s, `<title>${head.title}</title>`)
  out = replaceTag(out, /<meta\s+name="description"[^>]*>/, head.description)
  out = replaceTag(out, /<meta\s+name="robots"[^>]*>/, head.robots)
  out = replaceTag(out, /<link\s+rel="canonical"[^>]*>/, head.canonical)
  out = replaceTag(out, /<meta\s+property="og:title"[^>]*>/, head.ogTitle)
  out = replaceTag(out, /<meta\s+property="og:description"[^>]*>/, head.ogDescription)
  out = replaceTag(out, /<meta\s+property="og:url"[^>]*>/, head.ogUrl)
  out = replaceTag(out, /<meta\s+property="og:image"[^>]*>/, head.ogImage)
  out = replaceTag(out, /<meta\s+name="twitter:title"[^>]*>/, head.twitterTitle)
  out = replaceTag(
    out,
    /<meta\s+name="twitter:description"[^>]*>/,
    head.twitterDescription,
  )
  out = replaceTag(out, /<meta\s+name="twitter:image"[^>]*>/, head.twitterImage)
  return out
}

function outputPathFor(route) {
  if (route === '/') return TEMPLATE_PATH
  return join(DIST, route.replace(/^\//, ''), 'index.html')
}

function main() {
  const template = readFileSync(TEMPLATE_PATH, 'utf-8')

  for (const page of PAGES) {
    const head = metaFor(page)
    const rendered = renderPage(template, head)
    const outPath = outputPathFor(page.route)
    mkdirSync(dirname(outPath), { recursive: true })
    writeFileSync(outPath, rendered)
    console.log(`prerendered ${page.route} -> ${outPath.replace(ROOT + '/', '')}`)
  }
}

main()
