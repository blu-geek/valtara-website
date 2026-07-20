// Prerenders static HTML for every public marketing route so social
// crawlers (LinkedIn, X, Facebook, Slack) get correct per-page title,
// description, and image — those crawlers don't execute JS, so without
// this every shared URL fell back to whatever vercel.json's catch-all
// rewrite serves (dist/index.html — the homepage's tags, always).
//
// This does NOT duplicate copy: it boots the real built app, visits each
// route, waits for that page's useMeta() call to run, and reads the
// resulting <head> tags straight out of the DOM — so the source of truth
// stays the React components. It then bakes those exact tags into a static
// HTML file at dist/<route>/index.html, keeping the body/script tags
// untouched so the SPA still boots normally for real visitors.
//
// Runs as part of `npm run build` (see package.json) — Vercel's static
// file serving checks the filesystem before applying vercel.json's SPA
// rewrite, so these prerendered files take priority for their exact paths;
// every other path (prototypes, unknown routes) still falls through to the
// client-rendered index.html as before.
import { preview } from 'vite'
import { chromium } from 'playwright'
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)))
const DIST = join(ROOT, 'dist')
const TEMPLATE_PATH = join(DIST, 'index.html')

const ROUTES = [
  '/',
  '/demos',
  '/solutions/enterprise-ai',
  '/solutions/workflow-automation',
  '/solutions/predictive-analytics',
  '/products/insights',
  '/products/pm',
  '/products/hospitality',
]

function replaceTag(html, matcher, tag) {
  if (!tag) return html
  if (matcher.test(html)) return html.replace(matcher, tag)
  // Tag didn't exist in the template (e.g. a route-specific addition) —
  // insert just before </head>.
  return html.replace('</head>', `    ${tag}\n  </head>`)
}

async function extractHead(page) {
  return page.evaluate(() => {
    const html = (sel) => document.querySelector(sel)?.outerHTML ?? null
    return {
      title: document.title,
      description: html('meta[name="description"]'),
      robots: html('meta[name="robots"]'),
      canonical: html('link[rel="canonical"]'),
      ogTitle: html('meta[property="og:title"]'),
      ogDescription: html('meta[property="og:description"]'),
      ogUrl: html('meta[property="og:url"]'),
      ogImage: html('meta[property="og:image"]'),
      twitterTitle: html('meta[name="twitter:title"]'),
      twitterDescription: html('meta[name="twitter:description"]'),
      twitterImage: html('meta[name="twitter:image"]'),
    }
  })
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

async function main() {
  const template = readFileSync(TEMPLATE_PATH, 'utf-8')

  const server = await preview({
    root: ROOT,
    preview: { port: 4174, strictPort: true },
  })
  const baseUrl = server.resolvedUrls.local[0].replace(/\/$/, '')

  const browser = await chromium.launch({ channel: 'chromium-headless-shell' })
  const page = await browser.newPage()

  try {
    for (const route of ROUTES) {
      await page.goto(`${baseUrl}${route}`, { waitUntil: 'networkidle' })
      // useMeta's effect runs on mount — one microtask tick is enough, but
      // give it a beat for safety under CI load.
      await page.waitForTimeout(200)
      const head = await extractHead(page)
      const rendered = renderPage(template, head)
      const outPath = outputPathFor(route)
      mkdirSync(dirname(outPath), { recursive: true })
      writeFileSync(outPath, rendered)
      console.log(`prerendered ${route} -> ${outPath.replace(ROOT + '/', '')}`)
    }
  } finally {
    await browser.close()
    await server.close()
  }
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
