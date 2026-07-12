export interface ProductSuite {
  name: string
  description: string
  href: string
  image: string
  imageAlt: string
}

// Copy per audit/site-audit.md — "Product Suites" section (verbatim; two typos
// fixed in the Fleet description: "maintainance" → "maintenance", "forcasting"
// → "forecasting"). Subdomains per the audit's sitemap; finance and health
// follow Francis's nav edits (finsyt.valtara.ai, afri-cura.com). The audit's
// unconfirmed kyc.valtara.ai lead (see audit's sitemap note) is relegated —
// finsyt.valtara.ai is the confirmed, precedent destination for Finance.
// Insights, Hospitality, and PM link to in-app interactive prototypes
// (src/prototypes/) rather than external subdomains — Francis's call, since
// no real subdomain exists for these yet. Valtara Insights, hospitality,
// and PM suites are '#' no longer.
export const productSuites: ProductSuite[] = [
  {
    name: 'Valt Omni agent',
    image: '/images/suites/omni.webp',
    imageAlt: 'Valt Omni agent product interface',
    description:
      'An advanced conversational AI system that handles both inbound and outbound communication across multiple channels, delivering natural language understanding and precise responses for seamless customer service, sales support, and internal communications',
    href: 'https://omni.valtara.ai',
  },
  {
    name: 'valt hr suite',
    image: '/images/suites/hr.webp',
    imageAlt: 'valt hr suite product interface',
    description:
      'A complete human resources management solution that streamlines recruitment, onboarding, performance reviews, and talent development through intelligent automation, predictive analytics, and personalized employee experiences.',
    href: 'https://hr-suite.valtara.ai',
  },
  {
    name: 'valt legal suite',
    image: '/images/suites/legal.webp',
    imageAlt: 'valt legal suite product interface',
    description:
      'An intelligent legal operations platform that automates document review, contract analysis, and compliance monitoring while providing case management tools and predictive insights to optimize legal strategy and resource allocation.',
    href: 'https://legaly.valtara.ai',
  },
  {
    name: 'VALT LMs',
    image: '/images/suites/lms.webp',
    imageAlt: 'VALT LMs product interface',
    description:
      'An adaptive learning management system that personalizes educational content delivery based on individual learning patterns, automates administrative tasks, and provides comprehensive analytics on learning outcomes and engagement metrics.',
    href: 'https://lms.valtara.ai',
  },
  {
    name: 'valt FLEET suite',
    image: '/images/suites/fleet.webp',
    imageAlt: 'valt FLEET suite product interface',
    description:
      'An AI-powered fleet management solution, maintenance and demand forecasting platform using predictive analytics with a dedicated multi-channel omni-agent which automates requests to achieve cost savings along with real-time sync for channel conflict resolution',
    href: 'https://fleet.valtara.ai',
  },
  {
    name: 'Valtara Insights',
    image: '/images/suites/insights.webp',
    imageAlt: 'Valtara Insights product interface',
    description:
      'A powerful business intelligence platform that transforms raw organizational data into actionable insights through automated data processing, advanced predictive modeling, and intuitive visualization tools for strategic decision-making.',
    href: '/suites/insights',
  },
  {
    name: 'valt finance suite',
    image: '/images/suites/finance.webp',
    imageAlt: 'valt finance suite product interface',
    description:
      'A comprehensive financial management platform that delivers automated transaction processing, advanced fraud detection, predictive cash flow modeling, and regulatory compliance monitoring for optimized financial operations and strategic planning.',
    href: 'https://finsyt.valtara.ai',
  },
  {
    name: 'valt hospitality suite',
    image: '/images/suites/hospitality.webp',
    imageAlt: 'valt hospitality suite product interface',
    description:
      'An integrated hospitality management solution that personalizes guest experiences, optimizes operational efficiency through intelligent resource allocation, and maximizes revenue through dynamic pricing and demand forecasting analytics.',
    href: '/suites/hospitality',
  },
  {
    name: 'valt PM suite',
    image: '/images/suites/pm.webp',
    imageAlt: 'valt PM suite product interface',
    description:
      'A sophisticated project management solution with predictive modeling that optimizes resource allocation, automatically identifies potential bottlenecks, and provides real-time progress tracking with intelligent recommendations for project success.',
    href: '/suites/pm',
  },
  {
    name: 'valt health suite',
    image: '/images/suites/health.webp',
    imageAlt: 'valt health suite product interface',
    description:
      'An end-to-end healthcare intelligence ecosystem integrating predictive clinical analytics, privacy-engineered data orchestration, and automated care pathway optimization. Preventable hospital readmissions and improved treatment adherence through real-time decision support.',
    href: 'https://afri-cura.com',
  },
  {
    name: 'VALT INTELLIDOC suite',
    image: '/images/suites/intellidoc.webp',
    imageAlt: 'VALT INTELLIDOC suite product interface',
    description:
      'A comprehensive 100% on-prem document intelligence with enterprise-grade capabilities powered by secure advanced AI, compliant AI assistance, and smart document analysis for organizations. Enterprise-ready with a SharePoint integration and RBAC',
    href: 'https://intellidoc.valtara.ai',
  },
  {
    name: 'valt realtor suite',
    image: '/images/suites/realtor.webp',
    imageAlt: 'valt realtor suite product interface',
    description:
      'A sophisticated real estate platform that combines market analysis, client matching algorithms, and automated marketing tools to streamline property transactions, optimize pricing strategies, and enhance client relationship management.',
    href: 'https://realtor.valtara.ai',
  },
]
