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
}

/** Live AI-First Enablement intake (Organizations edition). */
export const enablementIntakeUrl = 'https://enablement.valtara.ai'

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
  },
]
