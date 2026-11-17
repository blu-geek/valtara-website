export interface ProductSuite {
  name: string
  description: string
  /** "Learn more" destination — the product's landing page for the 3
   *  in-site prototypes, or the external demo URL for the rest. */
  href: string
  /** The actual live interactive route (/suites/:slug) — only set for the
   *  3 in-site prototypes. DemosPage's "Launch Interactive Demo" button
   *  uses this directly, bypassing the landing page. */
  demoHref?: string
  image: string
  imageAlt: string
  /** Industries this demo serves — chips on the /demos page. */
  industries: string[]
  /** Homepage position (1 = first). Only set for the short "AI agents &
   *  automations" sample — the full list lives at /demos. */
  featured?: number
  /** Short agent-framed pitch used on the homepage card instead of the
   *  long product description. */
  summary?: string
  /** Demo site is down — shown on /demos without a link, never featured,
   *  and filtered out of "see it in action" lists. */
  unavailable?: boolean
}

/** The homepage sample (in `featured` order) — the full set lives at /demos. */
export function featuredSuites(): ProductSuite[] {
  return productSuites
    .filter((suite) => suite.featured && !suite.unavailable)
    .sort((a, b) => (a.featured ?? 0) - (b.featured ?? 0))
}

// Copy per audit/site-audit.md — "Product Suites" section (verbatim; two
// typos fixed in the Fleet description: "maintainance" → "maintenance",
// "forcasting" → "forecasting"; product names normalized to Title Case for
// consistency, per Francis's audit-response request).
//
// Finance (finsyt.valtara.ai) and Health (curanatics.com) have been promoted
// to src/data/flagshipProducts.ts — they're real, live products, not
// capability demos. The remaining 10 here (7 external + the 3 in-app
// interactive prototypes) are framed as "capability demos" — things Valtara
// can build and ship on request, not standalone live products.
export const productSuites: ProductSuite[] = [
  {
    name: 'Valt Omni Agent',
    image: '/images/shortcuts/omni.webp',
    imageAlt: 'Valt Omni Agent product interface',
    description:
      'An advanced conversational AI system that handles both inbound and outbound communication across multiple channels, delivering natural language understanding and precise responses for seamless customer service, sales support, and internal communications',
    href: 'https://omni.valtara.ai',
    industries: ['Customer Service', 'Sales & Outreach', 'Enterprise Communications'],
    featured: 1,
    summary:
      'A conversational AI agent that handles inbound and outbound conversations across multiple channels, for customer service, sales support, and internal communications.',
  },
  {
    name: 'Valt HR Suite',
    image: '/images/shortcuts/hr.webp',
    imageAlt: 'Valt HR Suite product interface',
    description:
      'A complete human resources management solution that streamlines recruitment, onboarding, performance reviews, and talent development through intelligent automation, predictive analytics, and personalized employee experiences.',
    // Live demo URL is hr-suite.valtara.ai — blanked while the site is
    // timing out (verified 2026-11-17) so it never ships in the bundle.
    // Restore the URL and drop `unavailable` once it's back up.
    href: '',
    industries: ['Human Resources', 'Recruitment', 'Professional Services'],
    unavailable: true,
  },
  {
    name: 'Valt Legal Suite',
    image: '/images/shortcuts/legal.webp',
    imageAlt: 'Valt Legal Suite product interface',
    description:
      'An intelligent legal operations platform that automates document review, contract analysis, and compliance monitoring while providing case management tools and predictive insights to optimize legal strategy and resource allocation.',
    href: 'https://legaly.valtara.ai',
    industries: ['Legal', 'Compliance', 'Professional Services'],
  },
  {
    name: 'Valt LMs',
    image: '/images/shortcuts/lms.webp',
    imageAlt: 'Valt LMs product interface',
    description:
      'An adaptive learning management system that personalizes educational content delivery based on individual learning patterns, automates administrative tasks, and provides comprehensive analytics on learning outcomes and engagement metrics.',
    href: 'https://lms.valtara.ai',
    industries: ['Education', 'Corporate Training', 'Non-Profit'],
  },
  {
    name: 'Valt Fleet Suite',
    image: '/images/shortcuts/fleet.webp',
    imageAlt: 'Valt Fleet Suite product interface',
    description:
      'An AI-powered fleet management solution, maintenance and demand forecasting platform using predictive analytics with a dedicated multi-channel omni-agent which automates requests to achieve cost savings along with real-time sync for channel conflict resolution',
    href: 'https://fleet.valtara.ai',
    industries: ['Logistics', 'Field Services', 'Distribution'],
    featured: 3,
    summary:
      'An automation agent for fleet operations: it forecasts maintenance and demand, and fields service requests across channels so dispatch stays in sync.',
  },
  {
    name: 'Valtara Insights',
    image: '/images/suites/insights.webp',
    imageAlt: 'Valtara Insights product interface',
    description:
      'A powerful business intelligence platform that transforms raw organizational data into actionable insights through automated data processing, advanced predictive modeling, and intuitive visualization tools for strategic decision-making.',
    href: '/products/insights',
    demoHref: '/suites/insights',
    industries: ['Business Intelligence', 'Finance', 'Operations'],
  },
  {
    name: 'Valt Hospitality Suite',
    image: '/images/suites/hospitality.webp',
    imageAlt: 'Valt Hospitality Suite product interface',
    description:
      'An integrated hospitality management solution that personalizes guest experiences, optimizes operational efficiency through intelligent resource allocation, and maximizes revenue through dynamic pricing and demand forecasting analytics.',
    href: '/products/hospitality',
    demoHref: '/suites/hospitality',
    industries: ['Hospitality', 'Hotels & Resorts', 'Travel'],
  },
  {
    name: 'Valt PM Suite',
    image: '/images/suites/pm.webp',
    imageAlt: 'Valt PM Suite product interface',
    description:
      'A sophisticated project management solution with predictive modeling that optimizes resource allocation, automatically identifies potential bottlenecks, and provides real-time progress tracking with intelligent recommendations for project success.',
    href: '/products/pm',
    demoHref: '/suites/pm',
    industries: ['Project Management', 'Construction', 'Agencies & Consultancies'],
  },
  {
    name: 'Valt IntelliDoc Suite',
    image: '/images/shortcuts/intellidoc.webp',
    imageAlt: 'Valt IntelliDoc Suite product interface',
    description:
      'On-prem-deployable document intelligence with governed AI assistance and smart document analysis for organizations, with SharePoint integration and role-based access control (RBAC).',
    href: 'https://intellidoc.valtara.ai',
    industries: ['Document Intelligence', 'Government & Public Sector', 'Enterprise'],
    featured: 2,
    summary:
      'A document AI agent that reads, searches, and answers questions across your contracts and records, with an on-prem deployment option, SharePoint integration, and role-based access.',
  },
  {
    name: 'Valt Realtor Suite',
    image: '/images/shortcuts/realtor.webp',
    imageAlt: 'Valt Realtor Suite product interface',
    description:
      'A sophisticated real estate platform that combines market analysis, client matching algorithms, and automated marketing tools to streamline property transactions, optimize pricing strategies, and enhance client relationship management.',
    href: 'https://realtor.valtara.ai',
    industries: ['Real Estate', 'Property Management', 'Brokerages'],
  },
]
