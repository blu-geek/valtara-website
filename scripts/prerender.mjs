// Prerenders every public marketing route to static HTML: per-route meta
// (title, description, canonical, Open Graph / Twitter image) in <head>,
// and the fully rendered React page inside <div id="root">.
//
// Why: social unfurlers (LinkedIn, X, Facebook, Slack) and AI crawlers
// (GPTBot, ClaudeBot, PerplexityBot) don't execute JS. Without this, every
// route was meta tags around an empty #root, so the homepage had no
// readable content for them.
//
// How: `npm run build` also compiles src/entry-server.tsx with
// `vite build --ssr` into dist-ssr/. This script imports that bundle and
// renders each route with react-dom/static in plain Node — no browser. (A
// prior version used Playwright + `vite preview`, but Vercel's build
// container has no OS-level shared libraries for Chromium to launch, so
// that only ever worked locally. This approach needs nothing beyond Node.)
// src/main.tsx then hydrates the markup (hydrateRoot) when the
// data-ssr-route stamp on #root matches the URL being viewed.
//
// Content comes from the React components themselves, so copy changes in
// src/ flow into the static HTML automatically. Meta still comes from the
// PAGES table below, which mirrors each route's useMeta() call (see
// src/pages/*.tsx and src/data/{innovativeSolutions,prototypeLandings}.ts)
// — keep the two in sync per the contract in src/hooks/useMeta.ts. The
// script fails the build if a route from entry-server's publicRoutes has no
// meta here (or vice versa), so a new route can't ship half-prerendered.
//
// Vercel's static file serving checks the filesystem before applying
// vercel.json's rewrite, so these files take priority for their exact
// paths. Every other path (the /suites/* prototypes, unknown routes) is
// rewritten to dist/spa.html — the untouched empty-#root shell — and
// client-rendered as before.
//
// /blog: published articles also get Article JSON-LD. Drafts
// (draft: true) are skipped entirely — no HTML, no sitemap entry.
// dist/sitemap.xml is generated here from the same route list.
import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)))
const DIST = join(ROOT, 'dist')
const TEMPLATE_PATH = join(DIST, 'index.html')
const SPA_SHELL_PATH = join(DIST, 'spa.html')
const SSR_ENTRY = join(ROOT, 'dist-ssr', 'entry-server.js')

const SITE_URL = 'https://valtara.ai'
const DEFAULT_IMAGE = '/og-image.jpg'
const INSIGHTS_PATH = join(ROOT, 'src', 'data', 'insights.json')
const SITEMAP_PATH = join(DIST, 'sitemap.xml')

const PAGES = [
  {
    route: '/',
    title: 'Valtara AI | Governed AI for Businesses, from Readiness to Production',
    description:
      'Governed AI for businesses, from readiness to production. Start with a two-week readiness diagnostic, prove value in a 30-day pilot, scale human-in-the-loop.',
  },
  {
    route: '/demos',
    title: 'Capability Demos | Valtara AI',
    description:
      'Explore the full collection of Valtara AI capability demos — functional prototypes and reference builds across legal, hospitality, property management, fleet, document intelligence, and more.',
    image: '/images/og/demos.jpg',
  },
  {
    route: '/sample-readiness-brief',
    title: 'Sample AI Readiness Brief | Valtara AI',
    description:
      'An illustrative AI readiness brief for a fictional organization: six scored dimensions, the overall band, the top three gaps, and the first moves.',
  },
  {
    route: '/contact',
    title: 'Contact | Valtara AI',
    description:
      'Tell Valtara AI what you want to build or fix. Share the workflow, product idea or question, and the team will come back with a clear next step.',
  },
  {
    route: '/faq',
    title: 'FAQ | Valtara AI',
    description:
      'Answers on how Valtara AI works: engagements, integrations, data protection, responsible AI and Valtify.',
  },
  // /legal and /legal/*: mirror LegalIndexPage and each doc's title and
  // summary in src/data/legal.ts.
  {
    route: '/legal',
    title: 'Legal | Valtara AI',
    description:
      'Valtara AI’s privacy policy, terms of service, cookie policy, intellectual property policy and third-party services.',
  },
  {
    route: '/legal/privacy',
    title: 'Privacy Policy | Valtara AI',
    description:
      'What personal information we collect, why, who processes it for us, how long we keep it, and your rights.',
  },
  {
    route: '/legal/terms',
    title: 'Terms of Service | Valtara AI',
    description:
      'The terms for using valtara.ai, its subdomains, Valt and our demos, and how they relate to client agreements.',
  },
  {
    route: '/legal/cookies',
    title: 'Cookie Policy | Valtara AI',
    description:
      'The cookies and browser storage our sites use, what each is for, and how to change your choice.',
  },
  {
    route: '/legal/ip-policy',
    title: 'Intellectual Property Policy | Valtara AI',
    description:
      'Who owns what in client projects, Valtify deployments, partnerships and licensing arrangements.',
  },
  {
    route: '/legal/third-party-services',
    title: 'Third-Party Services | Valtara AI',
    description:
      'The service providers that process data for us, what each does, and how we depend on them.',
  },
  {
    // Mirrors privateAiMeta in src/data/privateAi.ts.
    route: '/solutions/private-ai',
    title: 'Valtify | Valtara AI',
    description:
      'Models fine-tuned on your data and run on your own hardware. You own the data, the trained weights and the logs.',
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

function renderPage(template, head, page, body) {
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
  if (page.ogType) {
    out = replaceTag(
      out,
      /<meta\s+property="og:type"[^>]*>/,
      `<meta property="og:type" content="${page.ogType}">`,
    )
  }
  if (page.jsonLd) {
    // Escape "<" so article text can never close the script tag early.
    const json = JSON.stringify(page.jsonLd).replace(/</g, '\\u003c')
    out = out.replace(
      '</head>',
      () => `    <script type="application/ld+json">${json}</script>\n  </head>`,
    )
  }
  if (!out.includes('<div id="root"></div>')) {
    throw new Error('dist/index.html has no empty <div id="root"></div> to fill')
  }
  out = out.replace(
    '<div id="root"></div>',
    // Function replacement: rendered markup may contain "$&"-style patterns.
    () => `<div id="root" data-ssr-route="${escapeHtml(page.route)}">${body}</div>`,
  )
  return out
}

// ---------------------------------------------------------------------------
// Insights: per-article meta + Article JSON-LD (bodies come from SSR)
// ---------------------------------------------------------------------------

// Mirrors isPublished() in src/data/insights.ts.
function isPublished(insight) {
  return !insight.draft
}

function articleJsonLd(insight) {
  const url = `${SITE_URL}/blog/${insight.slug}`
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: insight.title,
    description: insight.description,
    datePublished: insight.date,
    dateModified: insight.updated ?? insight.date,
    author: { '@type': 'Person', name: insight.author, url: SITE_URL },
    publisher: {
      '@type': 'Organization',
      name: 'Valtara AI',
      url: SITE_URL,
      logo: { '@type': 'ImageObject', url: `${SITE_URL}/logo.webp` },
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    url,
    image: `${SITE_URL}${DEFAULT_IMAGE}`,
    citation: insight.sources.map((source) => ({
      '@type': 'CreativeWork',
      name: source.label,
      url: source.url,
    })),
  }
}

function insightsPages(published) {
  return [
    {
      route: '/blog',
      title: 'Insights | Valtara AI',
      description:
        'Short, sourced analysis on how organizations actually adopt AI, from the team that builds it. Every statistic links to its source.',
      sitemap: { changefreq: 'weekly', priority: '0.7' },
    },
    ...published.map((insight) => ({
      route: `/blog/${insight.slug}`,
      title: `${insight.title} | Valtara AI`,
      description: insight.description,
      ogType: 'article',
      image: insight.image,
      jsonLd: articleJsonLd(insight),
      sitemap: {
        lastmod: insight.updated ?? insight.date,
        changefreq: 'monthly',
        priority: '0.6',
      },
    })),
  ]
}

// ---------------------------------------------------------------------------
// Sitemap: one <url> per prerendered route
// ---------------------------------------------------------------------------

// Kept apart from PAGES so that table stays a pure mirror of useMeta().
function sitemapHintsFor(route) {
  if (route === '/') return { changefreq: 'weekly', priority: '1.0' }
  if (route === '/demos') return { changefreq: 'weekly', priority: '0.8' }
  if (route.startsWith('/solutions/')) return { changefreq: 'monthly', priority: '0.8' }
  if (route.startsWith('/legal')) return { changefreq: 'yearly', priority: '0.3' }
  return { changefreq: 'monthly', priority: '0.7' }
}

function writeSitemap(pages) {
  const entries = pages.map((page) => {
    const hints = page.sitemap ?? sitemapHintsFor(page.route)
    const lines = [`    <loc>${SITE_URL}${page.route}</loc>`]
    if (hints.lastmod) lines.push(`    <lastmod>${hints.lastmod}</lastmod>`)
    lines.push(`    <changefreq>${hints.changefreq}</changefreq>`)
    lines.push(`    <priority>${hints.priority}</priority>`)
    return `  <url>\n${lines.join('\n')}\n  </url>`
  })
  writeFileSync(
    SITEMAP_PATH,
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join('\n')}\n</urlset>\n`,
  )
  console.log(`sitemap: ${entries.length} URL(s) -> dist/sitemap.xml`)
}

function outputPathFor(route) {
  if (route === '/') return TEMPLATE_PATH
  return join(DIST, route.replace(/^\//, ''), 'index.html')
}

async function main() {
  const { render, publicRoutes } = await import(pathToFileURL(SSR_ENTRY).href)
  const template = readFileSync(TEMPLATE_PATH, 'utf-8')
  // Untouched client shell for routes that aren't prerendered (vercel.json
  // rewrites everything else here).
  copyFileSync(TEMPLATE_PATH, SPA_SHELL_PATH)

  const published = JSON.parse(readFileSync(INSIGHTS_PATH, 'utf-8'))
    .filter(isPublished)
    .sort((a, b) => b.date.localeCompare(a.date))
  const pages = [...PAGES, ...insightsPages(published)]

  // The app's route list and the meta table must agree exactly.
  const metaRoutes = new Set(pages.map((page) => page.route))
  const appRoutes = new Set(publicRoutes)
  const missingMeta = publicRoutes.filter((route) => !metaRoutes.has(route))
  const notInApp = pages.map((p) => p.route).filter((route) => !appRoutes.has(route))
  if (missingMeta.length || notInApp.length) {
    throw new Error(
      `prerender route mismatch — no meta in PAGES for: [${missingMeta.join(', ')}]; ` +
        `in PAGES but not a public app route: [${notInApp.join(', ')}]`,
    )
  }

  for (const page of pages) {
    const body = await render(page.route)
    const rendered = renderPage(template, metaFor(page), page, body)
    const outPath = outputPathFor(page.route)
    mkdirSync(dirname(outPath), { recursive: true })
    writeFileSync(outPath, rendered)
    console.log(
      `prerendered ${page.route} -> ${outPath.replace(ROOT + '/', '')} (${(body.length / 1024).toFixed(1)} KB markup)`,
    )
  }

  writeSitemap(pages)
}

await main()
