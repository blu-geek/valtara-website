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
    compliance: 'KYC · AML · BVN-Linked Scoring · Designed for CBN Guidelines',
    description:
      'FinSyt delivers KYC, fraud detection, and BVN-linked credit scoring built for banks and microfinance institutions across Nigeria and West Africa, designed to align with CBN regulatory guidelines.',
    href: 'https://finsyt.valtara.ai',
    linkLabel: 'See FinSyt',
  },
  {
    name: 'Insurance & Estate Planning',
    compliance: 'FSRA-Aware Guardrails · Licensed Agent Compliance',
    description:
      'Bequesta automates lead discovery and outreach for licensed Canadian insurance agents and estate planning consultants, with every AI-generated message kept inside FSRA communication guidelines by design.',
    href: 'https://bequesta.ca',
    linkLabel: 'See Bequesta',
  },
  {
    name: 'Healthcare',
    compliance: 'Patient Data Handling Designed to Align with NDPR & GDPR',
    description:
      'Curanatics delivers mental health and neuropsychiatric care across Africa — AI screening, telepsychiatry with verified specialists, real-time translation across six languages, and longitudinal health records.',
    href: 'https://curanatics.com',
    linkLabel: 'See Curanatics',
  },
  {
    name: 'Agriculture & Livestock',
    compliance: 'Halal Certification Support · Traceability',
    description:
      'Livestockr runs order pipelines, herd tracking, and workflows that support Halal-certified processing for Canadian Prairie farms and abattoirs, with traceability from intake to delivery.',
    href: 'https://livestockr.ca',
    linkLabel: 'See Livestockr',
  },
  {
    name: 'Document & Business Intelligence',
    compliance: 'On-Prem Deployment Option · RBAC · SharePoint Integration',
    description:
      'Valt IntelliDoc and Valtara Insights turn contracts, records, and raw organizational data into searchable, auditable intelligence — deployable fully on-prem where data can\'t leave the building.',
    href: '/products/insights',
    linkLabel: 'See Valtara Insights',
  },
  {
    name: 'Enterprise AI Enablement',
    compliance: 'AI Governance · NIST AI RMF-Aligned Practices',
    description:
      'For HR, legal, project management, and other professional service functions, our advisory practice applies the same governance discipline — explainable, auditable AI, not a black box.',
  },
]
