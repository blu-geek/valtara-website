import { useEffect } from 'react'

const SITE_URL = 'https://valtara.ai'
const DEFAULT_IMAGE = '/og-image.jpg'

interface MetaOptions {
  title: string
  description?: string
  /** e.g. 'noindex, follow' — omit for the default 'index, follow' */
  robots?: string
  /** Path only, e.g. '/suites/insights' — combined with SITE_URL */
  canonicalPath: string
  /** Path only, e.g. '/images/og/demos.jpg' — defaults to the sitewide og-image.jpg */
  image?: string
}

function setMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function setCanonical(href: string) {
  let el = document.querySelector('link[rel="canonical"]')
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', 'canonical')
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

// Updates document.title, meta description/robots, canonical link, and
// Open Graph / Twitter tags on route change. This covers real browsers and
// any crawler that executes JS (Google). Social unfurlers (LinkedIn, X,
// Facebook, Slack) do NOT run JS — they read the static HTML shell as
// served, so per-route correctness for those depends on scripts/prerender.mjs
// baking these same values into dist/<route>/index.html at build time. Keep
// the two in sync: this hook's defaults (DEFAULT_IMAGE, SITE_URL) match the
// prerender script's.
export function useMeta({
  title,
  description,
  robots,
  canonicalPath,
  image,
}: MetaOptions) {
  useEffect(() => {
    const url = `${SITE_URL}${canonicalPath}`
    const imageUrl = `${SITE_URL}${image ?? DEFAULT_IMAGE}`

    document.title = title
    if (description) setMetaTag('name', 'description', description)
    setMetaTag('name', 'robots', robots ?? 'index, follow')
    setCanonical(url)

    setMetaTag('property', 'og:title', title)
    if (description) setMetaTag('property', 'og:description', description)
    setMetaTag('property', 'og:url', url)
    setMetaTag('property', 'og:image', imageUrl)

    setMetaTag('name', 'twitter:title', title)
    if (description) setMetaTag('name', 'twitter:description', description)
    setMetaTag('name', 'twitter:image', imageUrl)
  }, [title, description, robots, canonicalPath, image])
}
