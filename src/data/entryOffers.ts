import { navCta } from './nav'

export interface EntryOffer {
  id: 'diagnostic' | 'pilot'
  /** Short sequencing label shown above the name, e.g. "Step 1". */
  step: string
  name: string
  duration: string
  summary: string
  includes: string[]
  /** CPMAI lifecycle phases this offer covers — same names as services.ts. */
  cpmaiPhases: string[]
  /**
   * Published price. Leave undefined until Francis sets it — the card then
   * shows "Fixed scope · fixed fee" instead of a number.
   * TODO(Francis): set prices for both offers, or keep them proposal-only.
   * The one precedent is a single client's two-week assessment; it is a
   * reference point, not a rate card, so nothing is published from it.
   */
  price?: string
  /** Primary call to action on the card. */
  cta: { label: string; href: string; external: boolean }
  /** Optional secondary link, e.g. the sample readiness brief. */
  secondary?: { label: string; href: string }
}

/** Live AI-First Enablement intake (Organizations edition). */
export const enablementIntakeUrl = 'https://enablement.valtara.ai'

/** Scoping calls book through the same Calendly link as the nav CTA. */
export const scopingCallUrl = navCta.href

// Fixed-scope entry offers for cold visitors, drawn from the AI-First
// Enablement service catalog (Assess stage first, then a pilot). Copy makes
// no claims about outcomes, certifications, or clients beyond what is
// verified — it describes scope and deliverables only.
export const entryOffers: EntryOffer[] = [
  {
    id: 'diagnostic',
    step: 'Step 1',
    name: 'AI Readiness Diagnostic',
    duration: '2 weeks',
    summary:
      'An honest read of whether your organization is ready for AI, and what to fix first.',
    includes: [
      'Intake from leadership and each business unit',
      'Scoring across six readiness dimensions',
      'Your top three gaps, ranked',
      'A readiness brief with recommended first moves',
    ],
    cpmaiPhases: ['Business Understanding', 'Data Understanding'],
    price: undefined,
    cta: {
      label: 'Start the intake',
      href: enablementIntakeUrl,
      external: true,
    },
    secondary: {
      label: 'See a sample readiness brief',
      href: '/sample-readiness-brief',
    },
  },
  {
    id: 'pilot',
    step: 'Step 2',
    name: '30-Day Pilot',
    duration: '30 days',
    summary:
      'One use case from your diagnostic, built and tested inside a real team.',
    includes: [
      'One use case chosen from your readiness brief',
      'Success measures agreed on day one',
      'A working build, tested by the people who will use it',
      'A go / no-go call and a plan for what comes next',
    ],
    cpmaiPhases: ['Data Preparation', 'Model Building', 'Model Evaluation'],
    price: undefined,
    // The pilot follows the diagnostic, so it books a scoping call rather
    // than sending a cold visitor into the intake a second time.
    cta: {
      label: 'Book a scoping call',
      href: scopingCallUrl,
      external: true,
    },
  },
]

// ── For individual leaders ──────────────────────────────────────────────
// Executive Portfolio: the personal-brand offer (product ladder brochure in
// the assistant repo, projects/portfolio-product-ladder/). The buyer is one
// person, so it sits beside the organization path, not inside it. Prices
// live in the brochure and are not published here.

export interface IntakeEdition {
  id: 'csuite' | 'founders' | 'entrepreneurs'
  label: string
  description: string
  href: string
}

export const executivePortfolio = {
  name: 'Executive Portfolio',
  timeline: 'About 15 days',
  summary:
    'A personal website built to your brand, with booking built in, and room to add an assistant and your own operating system later.',
  includes: [
    'An intake on your goals, audiences, and content',
    'Custom design and build, unique to you',
    'Booking and contact, ready on launch day',
    'Optional upgrades: press kit, visitor routing, private analytics',
  ],
  editions: [
    {
      id: 'csuite',
      label: 'C-Suite',
      description: 'For executives leading a company or a function.',
      href: 'https://csuite.valtara.ai',
    },
    {
      id: 'founders',
      label: 'Founders',
      description: 'For founders and co-founders, including fundraising goals.',
      href: 'https://founders.valtara.ai',
    },
    {
      id: 'entrepreneurs',
      label: 'Entrepreneurs',
      description: 'For people running several ventures under one name.',
      href: 'https://entrepreneurs.valtara.ai',
    },
  ] satisfies IntakeEdition[],
}
