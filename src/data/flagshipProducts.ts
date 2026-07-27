export interface FlagshipProduct {
  name: string
  tagline: string
  description: string
  badges: string[]
  image: string
  imageAlt: string
  href: string
}

// Real, live (or near-live) Valtara-built products — distinct from the
// capability-demo carousel below. Copy condensed from each product's own
// live site (visited directly, not invented) per Francis's confirmation of
// which 4 are the actual flagships.
export const flagshipProducts: FlagshipProduct[] = [
  {
    name: 'Bequesta',
    tagline: 'The Estate Planning Pipeline for Canadian Agents',
    description:
      'Automates lead discovery, AI-personalized outreach emails and video, and estate readiness assessments for licensed Canadian insurance agents and estate planning consultants.',
    badges: ['Live Platform', 'FSRA-Aware'],
    image: '/images/flagship/bequesta.webp',
    imageAlt: 'Bequesta estate planning pipeline homepage',
    href: 'https://bequesta.ca',
  },
  {
    name: 'Livestockr',
    tagline: 'Livestock Processing, Simplified',
    description:
      'One platform for orders, herd tracking, feed monitoring, and customer updates — built for Canadian Prairie farms and abattoirs.',
    badges: ['OCAS Principle', 'CFIA Traceability', 'Prairie-Scale Ready'],
    image: '/images/flagship/livestockr.webp',
    imageAlt: 'Livestockr livestock processing platform homepage',
    href: 'https://livestockr.ca',
  },
  {
    name: 'FinSyt',
    tagline: 'The Financial Intelligence Platform for Emerging Markets',
    description:
      'Live, production-deployed KYC, fraud detection, transaction monitoring, and BVN-linked credit scoring for banks and MFBs across Nigeria and West Africa.',
    badges: ['Live & Deployed', '8 Intelligence Modules'],
    image: '/images/flagship/finsyt.webp',
    imageAlt: 'FinSyt financial intelligence platform homepage',
    href: 'https://finsyt.valtara.ai',
  },
  {
    name: 'Curanatics',
    tagline: 'Mental Health & Neuropsychiatric Care — Across Africa',
    description:
      'Connects patients with verified African psychiatrists, psychologists, and neurodivergence specialists — AI mental health screening, telepsychiatry, real-time translation across six languages, hypertension monitoring, and longitudinal health records.',
    badges: ['Live Platform', 'Across Africa'],
    image: '/images/flagship/curanatics.webp',
    imageAlt: 'Curanatics mental health care platform homepage',
    href: 'https://curanatics.com',
  },
]
