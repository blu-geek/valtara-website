import rawInsights from './insights.json'

// Data model for the /insights section — short, cited Valtara point-of-view
// articles written to be quoted by AI answer engines and search.
//
// The article content itself lives in ./insights.json (not inline here) so
// scripts/prerender.mjs can read the exact same data with plain Node —
// Vercel's build runs the prerender step as dependency-free Node, which
// can't import TypeScript. This file adds the types and the helpers the
// React pages use; the prerender script mirrors isPublished() and
// parseInline() in plain JS. Keep them in sync.
//
// Authoring rules (see audit/content-engine.md):
// - Every statistic carries an inline source link, written as
//   [link text](https://url), and the same URL appears in `sources`.
// - No invented client stories, metrics, or quotes.
// - New posts start with `draft: true`. Drafts are excluded from the
//   index, the sitemap, and the prerendered HTML, and 404 in production.
//   They are viewable at /insights/<slug> under `npm run dev` for review.

export interface InsightSection {
  heading: string
  /** Plain text; inline links as [text](https://url). */
  paragraphs: string[]
}

export interface InsightSource {
  label: string
  url: string
}

export interface Insight {
  slug: string
  title: string
  description: string
  /** ISO date, YYYY-MM-DD */
  date: string
  /** ISO date of the last substantive revision, if any (sitemap lastmod, JSON-LD dateModified). */
  updated?: string
  author: string
  draft: boolean
  /** Cover image path under /public, e.g. /images/blog/<slug>.jpg. Every post needs one. */
  image?: string
  /** Alt text for the cover image. */
  imageAlt?: string
  sections: InsightSection[]
  sources: InsightSource[]
}

export const allInsights: Insight[] = rawInsights

export function isPublished(insight: Insight) {
  return !insight.draft
}

/** Published posts, newest first. */
export const publishedInsights: Insight[] = allInsights
  .filter(isPublished)
  .sort((a, b) => b.date.localeCompare(a.date))

/** Published posts always; drafts too under `npm run dev` for review. */
export function getInsight(slug: string | undefined): Insight | undefined {
  const insight = allInsights.find((item) => item.slug === slug)
  if (!insight) return undefined
  if (isPublished(insight) || import.meta.env.DEV) return insight
  return undefined
}

export type InlineToken =
  | { type: 'text'; text: string }
  | { type: 'link'; text: string; href: string }

const LINK_PATTERN = /\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g

/** Splits a paragraph into text and [text](url) link tokens. */
export function parseInline(paragraph: string): InlineToken[] {
  const tokens: InlineToken[] = []
  let last = 0
  for (const match of paragraph.matchAll(LINK_PATTERN)) {
    const index = match.index ?? 0
    if (index > last) {
      tokens.push({ type: 'text', text: paragraph.slice(last, index) })
    }
    tokens.push({ type: 'link', text: match[1], href: match[2] })
    last = index + match[0].length
  }
  if (last < paragraph.length) {
    tokens.push({ type: 'text', text: paragraph.slice(last) })
  }
  return tokens
}

/** e.g. "November 17, 2026" — UTC so the date never shifts a day. */
export function formatInsightDate(date: string) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString('en-CA', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  })
}
