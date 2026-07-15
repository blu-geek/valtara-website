export interface SolutionCard {
  title: string
  body: string
  cta: string
  href: string
  tag?: string
  image?: string
  imageAlt?: string
  /** Anchor id for cards that are themselves a nav/CTA destination. */
  id?: string
  /** Minimalist granular tags — specific services/algorithms/concepts. */
  concepts?: string[]
}

// Copy per audit/site-audit.md — "Innovative AI Solutions block" (verbatim).
// Images ported from the live site's Webflow CDN (audit follow-up).
export const innovativeSolutions: SolutionCard[] = [
  {
    title: 'Transforming Business with AI',
    body: 'Discover how we tweak systems and operations to streamline operations, enhance productivity, and drive growth with smart systems.',
    cta: 'Explore',
    href: '#ai-suites',
    image: '/images/solutions/command-centre.avif',
    imageAlt: 'A futuristic command centre',
  },
  {
    title: 'Revolutionize Your Workflow',
    body: 'Leverage AI to automate tasks and unlock new efficiencies in your business processes.',
    cta: 'Engage',
    href: '#contact',
    tag: 'Think | Build | Ship',
    image: '/images/solutions/holographic-phone.avif',
    imageAlt: 'A holographic phone',
  },
  {
    title: 'Predictive Analytics for Success',
    body: 'Harness the power of data to make informed decisions and stay ahead of the competition.',
    cta: 'Delve',
    href: '#ai-suites',
    image: '/images/solutions/futuristic-office.avif',
    imageAlt: 'A futuristic office',
  },
]

// Copy per audit — "Enterprise AI / Analytics block" — expanded with
// industry-specific granular content and each card's own anchor per
// Francis's request. Graphics are hand-rolled SVG diagrams (see
// ConceptGraphics.tsx) depicting the actual concept, not stock photos.
// Each card is now also a nav destination (see data/nav.ts's "Platform
// Capabilities" group), so `href` points to its own anchor instead of the
// shared #ai-suites target all three used previously.
export const enterpriseSolutions: SolutionCard[] = [
  {
    id: 'enterprise-ai',
    title: 'Enterprise AI',
    body: 'AI that plugs into the systems you already run — CRM, ERP, data warehouse, and internal APIs — instead of forcing a rip-and-replace.',
    cta: 'Explore now',
    href: '#enterprise-ai',
    concepts: [
      'Multi-Model Orchestration',
      'Enterprise Data Integration',
      'Custom Model Fine-Tuning',
    ],
  },
  {
    id: 'workflow-automation',
    title: 'Workflow Automation',
    body: 'Automate the repetitive steps, keep a human in the loop where judgment matters — not a black box making decisions unsupervised.',
    cta: 'Find out more',
    href: '#workflow-automation',
    concepts: [
      'Robotic Process Automation',
      'Event-Driven Triggers',
      'Human-in-the-Loop Approval Gates',
    ],
  },
  {
    id: 'predictive-analytics',
    title: 'Predictive Analytics',
    body: 'Forecast what happens next from what already happened — trend projection and anomaly detection built on your own historical data.',
    cta: 'Start today',
    href: '#predictive-analytics',
    concepts: [
      'Time-Series Forecasting',
      'Anomaly Detection',
      'Regression & Classification Models',
    ],
  },
]
