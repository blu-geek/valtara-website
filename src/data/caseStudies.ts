export interface CaseStudyResult {
  /** e.g. "Manual review time" */
  metric: string
  /** e.g. "8 hrs → 1 hr per week" — must be measured, never estimated. */
  value: string
  /** Where the number comes from (client report, analytics export, etc.). */
  source: string
}

export interface CaseStudy {
  slug: string
  /** Product or engagement name. */
  title: string
  /** Client or organization name — only once written permission is on file. */
  client: string
  industry: string
  summary: string
  problem: string
  approach: string
  results: CaseStudyResult[]
  /** Optional attributed quote — only with the speaker's written permission. */
  quote?: { text: string; attribution: string }
  image?: string
  imageAlt?: string
  /** External product/client URL, if any. */
  href?: string
  /**
   * Publication gate. Only entries with `verified: true` render anywhere on
   * the site (page, homepage teaser, links). Set it to true ONLY when every
   * item below is satisfied:
   *   - problem / approach / results are filled with real, checkable facts
   *     (no invented metrics, clients, or quotes)
   *   - each result has a named source an enterprise buyer could ask to see
   *   - the client has given written permission to be named (and quoted)
   * Also add the route to scripts/prerender.mjs when an entry is verified so
   * social crawlers get its title/description.
   */
  verified: boolean
}

const TODO = 'TODO'

// Draft entries for the four flagship products. Facts here are limited to
// what the repo already states (src/data/flagshipProducts.ts) — every
// problem / approach / result / permission field is a TODO for Francis to
// fill from real engagement records. All are `verified: false`, so none of
// them render on the live site until confirmed.
export const caseStudies: CaseStudy[] = [
  {
    slug: 'bequesta',
    title: 'Bequesta',
    client: TODO, // TODO: early-adopter agent/firm name + written permission to name them
    industry: 'Insurance & Estate Planning',
    summary:
      'An estate planning pipeline for licensed Canadian insurance agents and estate planning consultants: lead discovery, AI-personalized outreach, and estate readiness assessments.',
    problem: TODO, // TODO: the agent's workflow problem, in their words
    approach: TODO, // TODO: what was configured/built; keep KB guardrail language (compliance-aware, not compliant)
    results: [], // TODO: measured results with source; no response/conversion claims without evidence
    image: '/images/flagship/bequesta.webp',
    imageAlt: 'Bequesta estate planning pipeline homepage',
    href: 'https://bequesta.ca',
    verified: false,
  },
  {
    slug: 'livestockr',
    title: 'Livestockr',
    client: TODO, // TODO: farm/abattoir name + written permission
    industry: 'Agriculture & Livestock',
    summary:
      'One platform for orders, herd tracking, feed monitoring, and customer updates, built for Canadian Prairie farms and abattoirs.',
    problem: TODO,
    approach: TODO,
    results: [], // TODO: measured results with source
    image: '/images/flagship/livestockr.webp',
    imageAlt: 'Livestockr livestock processing platform homepage',
    href: 'https://livestockr.ca',
    verified: false,
  },
  {
    slug: 'finsyt',
    title: 'FinSyt',
    client: TODO, // TODO: bank/MFB name + written permission (confirm a deployment exists)
    industry: 'Financial Services',
    summary:
      'KYC, fraud detection, transaction monitoring, and BVN-linked credit scoring, built for banks and MFBs across Nigeria and West Africa.',
    problem: TODO,
    approach: TODO,
    results: [], // TODO: measured results with source
    image: '/images/flagship/finsyt.webp',
    imageAlt: 'FinSyt financial intelligence platform homepage',
    href: 'https://finsyt.valtara.ai',
    verified: false,
  },
  {
    slug: 'curanatics',
    title: 'Curanatics',
    client: TODO, // TODO: clinic/provider name + written permission (no patient data)
    industry: 'Healthcare',
    summary:
      'Connects patients with African psychiatrists, psychologists, and neurodivergence specialists: AI mental health screening, telepsychiatry, real-time translation, and longitudinal health records.',
    problem: TODO,
    approach: TODO,
    results: [], // TODO: measured results with source
    image: '/images/flagship/curanatics.webp',
    imageAlt: 'Curanatics mental health care platform homepage',
    href: 'https://curanatics.com',
    verified: false,
  },
]

/** The only list anything on the site should render from. */
export const publishedCaseStudies = caseStudies.filter((study) => study.verified)

export function findPublishedCaseStudy(slug: string | undefined) {
  return publishedCaseStudies.find((study) => study.slug === slug)
}
