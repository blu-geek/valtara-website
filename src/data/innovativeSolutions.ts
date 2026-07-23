export interface SolutionOffering {
  title: string
  description: string
}

export interface SolutionCard {
  title: string
  body: string
  cta: string
  href: string
  tag?: string
  /** Small label above the title — used by the sticky fold panels. */
  eyebrow?: string
  image?: string
  imageAlt?: string
  /** Distinct image for the /solutions/:slug hero — the homepage card and
   *  its detail modal share `image`, but the full detail page should look
   *  like its own destination, not a third repeat of the same photo. */
  detailImage?: string
  detailImageAlt?: string
  /** Anchor id — lets nav scroll directly to this card. Doubles as the
   *  /solutions/:slug route param for cards that have a detail page. */
  id?: string
  /** Granular offerings shown in the detail modal and the /solutions page. */
  offerings?: SolutionOffering[]
  /** One-line hero tagline for the /solutions/:slug page. */
  heroTagline?: string
  /** Industries this capability serves — chips on the /solutions page. */
  industries?: string[]
  /** Names matching src/data/productSuites.ts entries — "see it in action". */
  relatedDemos?: string[]
  /** CPMAI phases this capability leans on hardest — highlighted in the
   *  lifecycle strip on its /solutions page; the other phases still show,
   *  dimmed, since every build runs the full lifecycle. */
  cpmaiEmphasis?: string[]
}

/** The six CPMAI lifecycle phases, in delivery order. */
export const cpmaiPhases = [
  'Business Understanding',
  'Data Understanding',
  'Data Preparation',
  'Model Building',
  'Model Evaluation',
  'Model Operationalization',
]

// Copy per audit/site-audit.md — "Innovative AI Solutions block" (verbatim,
// including the per-card eyebrows from the original sticky-fold section).
// Images ported from the live site's Webflow CDN (audit follow-up).
// Each card navigates to its capability's /solutions page (shared with the
// Enterprise AI / Workflow / Predictive trio below).
export const innovativeSolutions: SolutionCard[] = [
  {
    title: 'Transforming Business with AI',
    eyebrow: 'Innovative AI Solutions',
    body: 'Your systems already hold the answer — we build the AI that finds it, automates around it, and turns it into growth.',
    cta: 'Explore',
    href: '/solutions/enterprise-ai',
    image: '/images/solutions/command-centre.avif',
    imageAlt: 'A futuristic command centre',
  },
  {
    title: 'Revolutionize Your Workflow',
    eyebrow: 'Cutting-Edge Technology',
    body: 'Leverage AI to automate tasks and unlock new efficiencies in your business processes.',
    cta: 'Engage',
    href: '/solutions/workflow-automation',
    tag: 'Think | Build | Ship',
    image: '/images/solutions/holographic-phone.avif',
    imageAlt: 'A holographic phone',
  },
  {
    title: 'Predictive Analytics for Success',
    eyebrow: 'AI-Driven Insights',
    body: 'Harness the power of data to make informed decisions and stay ahead of the competition.',
    cta: 'Delve',
    href: '/solutions/predictive-analytics',
    image: '/images/solutions/futuristic-office.avif',
    imageAlt: 'A futuristic office',
  },
]

// Copy per audit — "Enterprise AI / Analytics block". Original photos
// restored (per Francis — the idea was never to remove them). Each card's
// CTA ("Explore now"/"Find out more"/"Start today") opens a detail modal
// showing the granular offerings below, rather than navigating away — the
// card itself stays a light preview. `id` still lets nav scroll straight
// to the card (see data/nav.ts's "Platform Capabilities" group).
export const enterpriseSolutions: SolutionCard[] = [
  {
    id: 'enterprise-ai',
    title: 'Enterprise AI',
    body: 'AI that plugs into the systems you already run — CRM, ERP, data warehouse, and internal APIs — instead of forcing a rip-and-replace.',
    cta: 'Explore now',
    href: '#enterprise-ai',
    image: '/images/enterprise/office-space.avif',
    imageAlt: 'Interactive office space',
    detailImage: '/images/solutions/command-centre.avif',
    detailImageAlt: 'A futuristic command centre',
    heroTagline:
      'Production-grade AI wired into your CRM, ERP, and data stack — governed, logged, and access-controlled from day one.',
    industries: [
      'Financial Services',
      'Healthcare',
      'Insurance & Estate Planning',
      'Enterprise & Professional Services',
    ],
    relatedDemos: ['Valt Omni Agent', 'Valt IntelliDoc Suite', 'Valtara Insights'],
    cpmaiEmphasis: ['Business Understanding', 'Data Preparation', 'Model Operationalization'],
    offerings: [
      {
        title: 'Multi-Model Orchestration',
        description:
          'Route each task to the right model — not one model forced to do everything.',
      },
      {
        title: 'Enterprise Data Integration',
        description:
          'Connects to your CRM, ERP, and data warehouse directly — no manual exports.',
      },
      {
        title: 'Custom Model Fine-Tuning',
        description:
          'Tuned on your own data and terminology, not a generic off-the-shelf model.',
      },
      {
        title: 'Role-Based Access Control',
        description:
          'Every user sees only what their role permits — enforced at the AI layer too.',
      },
      {
        title: 'Audit Logging',
        description:
          'Every AI-driven decision is logged and traceable back to its inputs.',
      },
    ],
  },
  {
    id: 'workflow-automation',
    title: 'Workflow Automation',
    body: 'Automate the repetitive steps, keep a human in the loop where judgment matters — not a black box making decisions unsupervised.',
    cta: 'Find out more',
    href: '#workflow-automation',
    image: '/images/enterprise/robot.avif',
    imageAlt: 'A handy robot',
    detailImage: '/images/solutions/holographic-phone.avif',
    detailImageAlt: 'A holographic phone',
    heroTagline:
      'Automate the repetitive steps and keep humans on the judgment calls — with approval gates, exception routing, and full visibility.',
    industries: [
      'Financial Services',
      'Agriculture & Livestock',
      'Legal & Professional Services',
      'Real Estate',
    ],
    relatedDemos: ['Valt HR Suite', 'Valt Fleet Suite', 'Valt Legal Suite'],
    cpmaiEmphasis: ['Business Understanding', 'Model Building', 'Model Operationalization'],
    offerings: [
      {
        title: 'Robotic Process Automation',
        description:
          'Automates the repetitive, rules-based steps that used to eat up your team\'s day.',
      },
      {
        title: 'Event-Driven Triggers',
        description:
          'Workflows kick off automatically the moment a real-world event happens.',
      },
      {
        title: 'Human-in-the-Loop Approval Gates',
        description:
          'High-stakes steps pause for a real person to approve before proceeding.',
      },
      {
        title: 'Exception Handling',
        description:
          'Edge cases get routed to a human instead of silently failing or guessing.',
      },
      {
        title: 'Process Mining',
        description:
          'Surfaces where your actual workflow diverges from how it\'s documented.',
      },
    ],
  },
  {
    id: 'predictive-analytics',
    title: 'Predictive Analytics',
    body: 'Forecast what happens next from what already happened — trend projection and anomaly detection built on your own historical data.',
    cta: 'Start today',
    href: '#predictive-analytics',
    image: '/images/enterprise/interactive-page.avif',
    imageAlt: 'Interactive page',
    detailImage: '/images/solutions/futuristic-office.avif',
    detailImageAlt: 'A futuristic office',
    heroTagline:
      'Forecasts, anomaly flags, and drift monitoring built on your own historical data — with stated confidence, not false precision.',
    industries: [
      'Financial Services',
      'Healthcare',
      'Hospitality',
      'Agriculture & Livestock',
    ],
    relatedDemos: ['Valtara Insights', 'Valt Hospitality Suite', 'Valt PM Suite'],
    cpmaiEmphasis: ['Data Understanding', 'Data Preparation', 'Model Evaluation'],
    offerings: [
      {
        title: 'Time-Series Forecasting',
        description:
          'Projects what comes next from historical trend data specific to your business.',
      },
      {
        title: 'Anomaly Detection',
        description:
          'Flags the data points that break pattern before they become a real problem.',
      },
      {
        title: 'Regression & Classification Models',
        description:
          'Predicts a number or sorts into a category — matched to what you\'re asking.',
      },
      {
        title: 'Confidence Intervals',
        description:
          'Every forecast comes with a stated range, not a false sense of precision.',
      },
      {
        title: 'Model Drift Monitoring',
        description:
          'Tracks when a model\'s accuracy degrades over time and flags it for retraining.',
      },
    ],
  },
]
