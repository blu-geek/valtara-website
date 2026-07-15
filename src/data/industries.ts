export interface Industry {
  name: string
  compliance: string
  description: string
  href?: string
  linkLabel?: string
}

// Ties directly to the 4 real flagship products (src/data/flagshipProducts.ts)
// plus a catch-all for the advisory services and capability-demo products
// that aren't tied to one specific regulated vertical. Regulatory references
// are real and specific to where each product actually operates — not
// generic "we take compliance seriously" language. This list is
// illustrative, not exhaustive (see the section intro copy) — 6 cards here,
// not a ceiling on what Valtara can build for.
export const industries: Industry[] = [
  {
    name: 'Financial Services',
    compliance: 'KYC · AML · BVN-Linked Scoring · CBN Guidelines',
    description:
      'FinSyt runs live KYC, fraud detection, and BVN-linked credit scoring for banks and microfinance institutions across Nigeria and West Africa, built to CBN regulatory requirements from day one.',
    href: 'https://finsyt.valtara.ai',
    linkLabel: 'See FinSyt',
  },
  {
    name: 'Insurance & Estate Planning',
    compliance: 'FSRA-Aware Guardrails · Licensed Agent Compliance',
    description:
      'HeirWise automates lead discovery and outreach for licensed Canadian insurance agents, with every AI-generated message kept inside FSRA communication guidelines by design.',
    href: 'https://heirwise.ca',
    linkLabel: 'See HeirWise',
  },
  {
    name: 'Healthcare',
    compliance: 'Privacy-Engineered Data Orchestration',
    description:
      'Curanatics integrates predictive clinical analytics and care pathway optimization with patient data handling built around privacy-by-design, not bolted on after the fact.',
    href: 'https://curanatics.com',
    linkLabel: 'See Curanatics',
  },
  {
    name: 'Agriculture & Livestock',
    compliance: 'Halal Certification Workflows · Traceability',
    description:
      'Livestockr runs order pipelines, herd tracking, and Halal-certified processing workflows for Canadian Prairie farms and abattoirs, with full traceability from intake to delivery.',
    href: 'https://livestockr.ca',
    linkLabel: 'See Livestockr',
  },
  {
    name: 'Document & Business Intelligence',
    compliance: '100% On-Prem Deployment · RBAC · SharePoint Integration',
    description:
      'Valt IntelliDoc and Valtara Insights turn contracts, records, and raw organizational data into searchable, auditable intelligence — deployable fully on-prem where data can\'t leave the building.',
    href: '/suites/insights',
    linkLabel: 'See Valtara Insights',
  },
  {
    name: 'Enterprise & Professional Services',
    compliance: 'AI Governance · NIST AI RMF-Aligned Practices',
    description:
      'For HR, legal, project management, and other professional service functions, our advisory practice applies the same governance discipline — explainable, auditable AI, not a black box.',
  },
]
