// Homepage hero copy. Two variants, one active.
// Rules: H1 ≤ 9 words, subhead ≤ 30 words, facts only (no certifications,
// client counts or metrics). Swap `activeHeroVariant` to test another angle.
// If you change the active variant, update the homepage meta title/description
// in index.html and the '/' entry of PAGES in scripts/prerender.mjs to match.

export interface HeroCta {
  label: string
  href: string
}

export interface HeroVariant {
  id: string
  eyebrow: string
  headline: string
  subhead: string
  primaryCta: HeroCta
  secondaryCta: HeroCta
}

const START_HERE = '/#start-here'
const BOOKING = 'https://cal.com/meet-fo/welcome'

export const heroVariants = {
  // A — Governance angle. Leads with governance for any business, including regulated ones (finance,
  // health, agriculture) who can't ship AI without oversight. Leads with what
  // makes Valtara different (governed, human-in-the-loop, CPMAI) and walks the
  // buyer down the entry ladder: diagnostic → pilot → production.
  governed: {
    id: 'governed',
    eyebrow: 'Advisory, builds and products',
    headline: 'Governed AI for Businesses, from Readiness to Production.',
    subhead:
      'Start with a two-week readiness diagnostic. Prove value in a 30-day pilot. Scale on the CPMAI lifecycle, human-in-the-loop by design. In the cloud or on your own hardware.',
    primaryCta: {
      label: 'Start with a Readiness Diagnostic',
      href: START_HERE,
    },
    secondaryCta: { label: 'Book a Call', href: BOOKING },
  },

  // C — Outcome / agent angle. One buyer: the operator or exec tired of AI
  // demos who wants P&L impact. Rejects "AI potential", positions agentic
  // workflows tied to a measurable outcome, and borrows credibility from the
  // four products Valtara already runs.
  outcome: {
    id: 'outcome',
    eyebrow: 'Agentic workflows, measured in outcomes',
    headline: 'Stop buying AI potential. Ship measurable outcomes.',
    subhead:
      'We design, build and govern agentic workflows tied to one measurable outcome, the same way we build our own four products. Human-in-the-loop by design.',
    primaryCta: {
      label: 'Start with a Readiness Diagnostic',
      href: START_HERE,
    },
    secondaryCta: { label: 'Book a Call', href: BOOKING },
  },
} satisfies Record<string, HeroVariant>

// A is active: it names the buyer and the differentiator in one line, matches
// the audit's recommended direction, and maps 1:1 to the Start Here offers.
export const activeHeroVariant: HeroVariant = heroVariants.governed

// Optional trust line under the CTAs. True facts only.
export const heroTrustLine = [
  'Based in Saskatchewan',
  'Human-in-the-loop by design',
  // Livestockr is not badged 'Live Platform' in flagshipProducts.ts, so
  // "4 live products" would overstate; this mirrors the Live Products
  // section's own wording ("live or launching now").
  '4 products live or launching',
]
