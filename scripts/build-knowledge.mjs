// Builds Valt's knowledge file, api/_site-content.js, from the site itself.
//
//   npm run build && npm run prerender && npm run knowledge
//
// - valtara: every prerendered page in dist/ (not the SPA shell, not the
//   /suites prototypes). The prerender already holds the full page text, so
//   no browser is needed (chessmass.org uses Playwright because it has no
//   prerender).
// - demos: the live demo sites, fetched over HTTPS. If a fetch fails, the
//   previous text for that demo is kept so a flaky demo never blanks Valt.
// - onboarding: hand-written below (the app sits behind sign-in).
// - hr: hand-written below (client-rendered app, almost no server text).
//
// The output is committed, so a deploy works even if this step is skipped.
import { readFile, readdir, writeFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { dirname, join, relative } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)))
const DIST = join(ROOT, 'dist')
const OUT = join(ROOT, 'api', '_site-content.js')
const SKIP_DEMOS = process.argv.includes('--no-demos')

const DEMOS = {
  omni: 'https://omni.valtara.ai',
  legaly: 'https://legaly.valtara.ai',
  lms: 'https://lms.valtara.ai',
  fleet: 'https://fleet.valtara.ai',
  intellidoc: 'https://intellidoc.valtara.ai',
  realtor: 'https://realtor.valtara.ai',
}
const DEMO_CAP = 15_000

const ONBOARDING = `Digital Onboarding Platform: a Valtara-built web app for onboarding new users digitally. Users sign up and complete their onboarding steps online, and administrators review and manage onboarding from a protected admin area. Detailed features, pricing and availability are not listed here; visitors should contact the Valtara team.`

const HR = "=== DEMO: VALT HR SUITE (hr-suite.valtara.ai) ===\nValt HR Suite is a demo of an AI-assisted recruiting and HR workspace built by Valtara AI. It shows how one workspace can cover the hiring lifecycle.\nAreas shown in the demo: Overview dashboard, Job sourcing and posting, Candidates, Pipeline, Resume processing, Assessments, Interviews, AI interviews, Scheduling, Candidate evaluation, Onboarding, Performance management, Talent development, Analytics, CRM integration, Technology stack, Success metrics, Settings.\nThe demo is live at hr-suite.valtara.ai. Never say it is offline or under maintenance. Visitors can sign in to the demo dashboard from its landing page. It is a walkthrough prototype and does not show real candidates or results.\nThe demo does not publish performance or return-on-investment figures, and it does not list named clients. Do not quote time-to-hire, cost-per-hire, accuracy, retention or ROI figures for it. If asked, say those figures are not confirmed here and offer to connect the visitor with the Valtara team.\nHiring decisions and candidate evaluations are for people to make; the demo presents AI scoring as support for those decisions.\nPricing, availability and how the HR Suite would be built for a specific business are not listed here. Visitors should contact the Valtara team."

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', rsquo: '’', lsquo: '‘', rdquo: '”', ldquo: '“', mdash: '—', ndash: '–', hellip: '…', middot: '·', copy: '©', reg: '®', trade: '™' }

function decode(s) {
  return s
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&([a-z]+);/gi, (m, n) => ENTITIES[n.toLowerCase()] ?? m)
}

// HTML to readable text: drop non-content elements, keep block structure as
// line breaks, collapse whitespace.
export function htmlToText(html) {
  let s = html
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<(script|style|svg|noscript|template|iframe|nav)\b[\s\S]*?<\/\1>/gi, '')
    .replace(/<([a-z0-9]+)\b[^>]*\bdata-assistant\b[^>]*>[\s\S]*?<\/\1>/gi, '')
    .replace(/<img\b[^>]*\balt="([^"]+)"[^>]*>/gi, ' $1 ')
    .replace(/<\/?(p|div|section|article|header|footer|main|li|ul|ol|h[1-6]|tr|table|br|blockquote|dd|dt|figure|figcaption|details|summary)\b[^>]*>/gi, '\n')
    .replace(/<[^>]+>/g, ' ')
  s = decode(s)
  return s
    .split('\n')
    .map((line) => line.replace(/[ \t\u00a0]+/g, ' ').trim())
    .filter(Boolean)
    .join('\n')
}

function between(html, open, close) {
  const i = html.search(open)
  if (i < 0) return ''
  const j = html.indexOf(close, i)
  return j < 0 ? html.slice(i) : html.slice(i, j + close.length)
}

async function findPages(dir) {
  const out = []
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name)
    if (entry.isDirectory()) out.push(...(await findPages(p)))
    else if (entry.name === 'index.html') out.push(p)
  }
  return out
}

async function buildValtara() {
  if (!existsSync(DIST)) throw new Error('dist/ not found: run npm run build && npm run prerender first')
  const pages = (await findPages(DIST))
    .map((file) => ({ file, route: '/' + relative(DIST, dirname(file)).split('\\').join('/') }))
    .map((p) => ({ ...p, route: p.route === '/' || p.route === '/.' ? '/' : p.route.replace(/^\/\.?\/?/, '/') }))
    .filter((p) => !p.route.startsWith('/suites'))
    .sort((a, b) => (a.route === '/' ? -1 : b.route === '/' ? 1 : a.route.localeCompare(b.route)))

  const sections = []
  let footer = ''
  for (const { file, route } of pages) {
    const html = await readFile(file, 'utf8')
    const title = decode((html.match(/<title>([^<]*)<\/title>/i) || [])[1] || route).trim()
    const main = htmlToText(between(html, /<main\b/i, '</main>'))
    if (!footer) footer = htmlToText(between(html, /<footer\b/i, '</footer>'))
    if (main) sections.push(`=== PAGE ${route} (${title}) ===\n${main}`)
  }
  if (footer) sections.push(`=== FOOTER (every page) ===\n${footer}`)
  return { text: sections.join('\n\n'), pages: pages.length }
}

async function fetchDemo(url) {
  const r = await fetch(url, { headers: { 'User-Agent': 'valtara-knowledge-build' }, signal: AbortSignal.timeout(20_000) })
  if (!r.ok) throw new Error(`HTTP ${r.status}`)
  const html = await r.text()
  const title = decode((html.match(/<title>([^<]*)<\/title>/i) || [])[1] || '').trim()
  const desc = decode((html.match(/<meta\s+name="description"\s+content="([^"]*)"/i) || [])[1] || '').trim()
  const body = htmlToText(between(html, /<body\b/i, '</body>') || html)
  const text = [title && `Title: ${title}`, desc && `Description: ${desc}`, body].filter(Boolean).join('\n')
  if (text.length < 80) throw new Error('page has almost no server-rendered text')
  return text.slice(0, DEMO_CAP)
}

async function previous() {
  if (!existsSync(OUT)) return {}
  try {
    const mod = await import(pathToFileURL(OUT).href + '?t=' + Date.now())
    return mod.SITE_CONTENT || {}
  } catch {
    return {}
  }
}

const prev = await previous()
const content = {}
const valtara = await buildValtara()
content.valtara = valtara.text
console.log(`valtara: ${valtara.pages} pages, ${valtara.text.length} chars`)

for (const [key, url] of Object.entries(DEMOS)) {
  if (SKIP_DEMOS) { content[key] = prev[key] || ''; continue }
  try {
    content[key] = await fetchDemo(url)
    console.log(`${key}: ${content[key].length} chars`)
  } catch (e) {
    content[key] = prev[key] || ''
    console.warn(`${key}: fetch failed (${e.message}); kept previous text (${content[key].length} chars)`)
  }
}
content.onboarding = ONBOARDING
content.hr = HR

const banner = '// GENERATED by scripts/build-knowledge.mjs. Do not edit by hand.\n'
await writeFile(
  OUT,
  `${banner}export const GENERATED_AT = ${JSON.stringify(new Date().toISOString())};\nexport const SITE_CONTENT = ${JSON.stringify(content, null, 1)};\n`,
)
console.log(`wrote ${relative(ROOT, OUT)}`)
