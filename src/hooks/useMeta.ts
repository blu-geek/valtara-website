import { useEffect } from 'react'

const SITE_URL = 'https://valtara.ai'

interface MetaOptions {
  title: string
  description?: string
  /** e.g. 'noindex, follow' — omit for the default 'index, follow' */
  robots?: string
  /** Path only, e.g. '/suites/insights' — combined with SITE_URL */
  canonicalPath: string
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

// Updates document.title, meta description, meta robots, and the canonical
// link on route change — this is a client-rendered SPA, so index.html's
// static tags only cover the "/" route; every other route needs these set
// at mount time.
export function useMeta({ title, description, robots, canonicalPath }: MetaOptions) {
  useEffect(() => {
    document.title = title
    if (description) setMetaTag('name', 'description', description)
    setMetaTag('name', 'robots', robots ?? 'index, follow')
    setCanonical(`${SITE_URL}${canonicalPath}`)
  }, [title, description, robots, canonicalPath])
}
