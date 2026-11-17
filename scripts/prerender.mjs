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
//
// /insights is the one section that also gets its BODY prerendered, so AI
// crawlers (GPTBot, ClaudeBot, PerplexityBot — none run JS) can read and
// quote the articles. The article text is rendered as semantic HTML
// *inside* <div id="root">. That's safe with the client app as written:
// src/main.tsx uses createRoot(), not hydrateRoot(), and createRoot clears
// whatever is already in the container on its first commit — so the static
// markup is what crawlers and no-JS visitors see, and React simply replaces
// it on mount (no hydration-mismatch risk, no change to main.tsx). The data
// comes from src/data/insights.json, the same file the React pages import;
// isPublished() and parseInline() below mirror src/data/insights.ts.
// Drafts (draft: true) are skipped entirely: no HTML, no sitemap entry.
// The sitemap (public/sitemap.xml, copied to dist by Vite) gets the
// /insights URLs appended here, so it stays in step with what's published.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)))
const DIST = join(ROOT, 'dist')
const TEMPLATE_PATH = join(DIST, 'index.html')

const SITE_URL = 'https://valtara.ai'
const DEFAULT_IMAGE = '/og-image.jpg'
const INSIGHTS_PATH = join(ROOT, 'src', 'data', 'insights.json')
const SITEMAP_PATH = join(DIST, 'sitemap.xml')
const PODCAST_URL = 'https://open.spotify.com/show/5QlCRINKbLxHgqUl51esZe'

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

function renderPage(template, head, page = {}) {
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
      `    <script type="application/ld+json">${json}</script>\n  </head>`,
    )
  }
  if (page.body) {
    out = out.replace('<div id="root"></div>', `<div id="root">${page.body}</div>`)
  }
  return out
}

// ---------------------------------------------------------------------------
// Insights: static article bodies, Article JSON-LD, sitemap entries
// ---------------------------------------------------------------------------

// Mirrors isPublished() in src/data/insights.ts.
function isPublished(insight) {
  return !insight.draft
}

// Mirrors parseInline() in src/data/insights.ts: [text](https://url) links.
const LINK_PATTERN = /\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g

function inlineHtml(paragraph) {
  let out = ''
  let last = 0
  for (const match of paragraph.matchAll(LINK_PATTERN)) {
    out += escapeHtml(paragraph.slice(last, match.index))
    out += `<a href="${escapeHtml(match[2])}" target="_blank" rel="noreferrer" class="text-brand-blue underline">${escapeHtml(match[1])}</a>`
    last = match.index + match[0].length
  }
  return out + escapeHtml(paragraph.slice(last))
}

function formatDate(date) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString('en-CA', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  })
}

// Minimal site chrome for the no-JS view: a way home and a way back.
const STATIC_HEADER = `<header class="bg-black px-4 py-4 text-white"><a href="/" class="font-heading text-lg">Valtara AI</a> <span aria-hidden="true">·</span> <a href="/insights" class="text-brand-blue">Insights</a></header>`
const STATIC_FOOTER = `<footer class="bg-black px-4 py-8 text-sm text-white/60"><p>Valtara AI · <a href="mailto:info@valtara.ai">info@valtara.ai</a> · <a href="/">valtara.ai</a></p></footer>`

function insightsIndexBody(published) {
  const list =
    published.length === 0
      ? `<div class="border-border rounded-2xl border p-8"><h2 class="text-2xl">The first articles are in review.</h2><p class="mt-3 text-black/70">Until they publish, hear the same thinking on <a href="${PODCAST_URL}" target="_blank" rel="noreferrer" class="text-brand-blue underline">Cognitive Code</a>, the Valtara AI podcast.</p></div>`
      : `<ul class="divide-border divide-y">${published
          .map(
            (insight) =>
              `<li class="py-8 first:pt-0"><article><time datetime="${insight.date}" class="text-sm text-black/50">${formatDate(insight.date)}</time><h2 class="mt-2 text-2xl leading-snug"><a href="/insights/${insight.slug}">${escapeHtml(insight.title)}</a></h2><p class="mt-3 text-black/70">${escapeHtml(insight.description)}</p></article></li>`,
          )
          .join('')}</ul>`

  return `${STATIC_HEADER}<main id="main-content"><section class="bg-black py-28 text-white md:py-36"><div class="mx-auto max-w-3xl px-4"><span class="font-body text-brand-blue text-sm tracking-wide uppercase">Insights</span><h1 class="mt-4 text-[45.28px] leading-[47.09px]">AI adoption, with the sources attached</h1><p class="mt-6 text-lg leading-relaxed text-white/70">Short, sourced analysis on how organizations actually adopt AI, from the team that builds it. Every statistic links to its source. No invented case studies.</p></div></section><section class="bg-white py-24"><div class="mx-auto max-w-3xl px-4">${list}</div></section></main>${STATIC_FOOTER}`
}

function insightArticleBody(insight) {
  const sections = insight.sections
    .map(
      (section) =>
        `<section class="mt-12 first:mt-0"><h2 class="text-3xl leading-tight">${escapeHtml(section.heading)}</h2>${section.paragraphs
          .map((p) => `<p class="mt-4 leading-relaxed text-black/80">${inlineHtml(p)}</p>`)
          .join('')}</section>`,
    )
    .join('')
  const sources = insight.sources
    .map(
      (source) =>
        `<li><a href="${escapeHtml(source.url)}" target="_blank" rel="noreferrer" class="text-brand-blue underline">${escapeHtml(source.label)}</a></li>`,
    )
    .join('')

  return `${STATIC_HEADER}<main id="main-content"><article><header class="bg-black py-28 text-white md:py-36"><div class="mx-auto max-w-3xl px-4"><a href="/insights" class="font-body text-brand-blue text-sm tracking-wide uppercase">Insights</a><h1 class="mt-4 text-[45.28px] leading-[47.09px]">${escapeHtml(insight.title)}</h1><p class="mt-6 text-lg leading-relaxed text-white/70">${escapeHtml(insight.description)}</p><p class="mt-6 text-sm text-white/50">By <span>${escapeHtml(insight.author)}</span> · <time datetime="${insight.date}">${formatDate(insight.date)}</time></p></div></header><section class="bg-white py-24"><div class="mx-auto max-w-3xl px-4">${sections}<section class="border-border mt-16 border-t pt-10"><h2 class="text-2xl">Sources</h2><ol class="mt-4 list-decimal space-y-2 pl-5 text-sm text-black/70">${sources}</ol></section><p class="mt-16"><a href="/insights" class="text-brand-blue underline">← All insights</a></p></div></section></article></main>${STATIC_FOOTER}`
}

function articleJsonLd(insight) {
  const url = `${SITE_URL}/insights/${insight.slug}`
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
      route: '/insights',
      title: 'Insights | Valtara AI',
      description:
        'Short, sourced analysis on how organizations actually adopt AI, from the team that builds it. Every statistic links to its source.',
      body: insightsIndexBody(published),
    },
    ...published.map((insight) => ({
      route: `/insights/${insight.slug}`,
      title: `${insight.title} | Valtara AI`,
      description: insight.description,
      ogType: 'article',
      body: insightArticleBody(insight),
      jsonLd: articleJsonLd(insight),
    })),
  ]
}

function updateSitemap(published) {
  const entries = [
    `  <url>\n    <loc>${SITE_URL}/insights</loc>\n    <changefreq>weekly</changefreq>\n    <priority>0.7</priority>\n  </url>`,
    ...published.map(
      (insight) =>
        `  <url>\n    <loc>${SITE_URL}/insights/${insight.slug}</loc>\n    <lastmod>${insight.updated ?? insight.date}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.6</priority>\n  </url>`,
    ),
  ]
  const sitemap = readFileSync(SITEMAP_PATH, 'utf-8')
  writeFileSync(
    SITEMAP_PATH,
    sitemap.replace('</urlset>', `${entries.join('\n')}\n</urlset>`),
  )
  console.log(`sitemap: appended ${entries.length} /insights URL(s) -> dist/sitemap.xml`)
}

function outputPathFor(route) {
  if (route === '/') return TEMPLATE_PATH
  return join(DIST, route.replace(/^\//, ''), 'index.html')
}

function main() {
  const template = readFileSync(TEMPLATE_PATH, 'utf-8')
  const published = JSON.parse(readFileSync(INSIGHTS_PATH, 'utf-8'))
    .filter(isPublished)
    .sort((a, b) => b.date.localeCompare(a.date))

  for (const page of [...PAGES, ...insightsPages(published)]) {
    const head = metaFor(page)
    const rendered = renderPage(template, head, page)
    const outPath = outputPathFor(page.route)
    mkdirSync(dirname(outPath), { recursive: true })
    writeFileSync(outPath, rendered)
    console.log(`prerendered ${page.route} -> ${outPath.replace(ROOT + '/', '')}`)
  }

  updateSitemap(published)
}

main()
