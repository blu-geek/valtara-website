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
    name: 'HeirWise',
    tagline: 'The Estate Planning Pipeline for Canadian Agents',
    description:
      'Automates lead discovery, AI-personalized outreach emails and video, and estate readiness assessments for licensed Canadian insurance agents.',
    badges: ['Live Platform', 'FSRA-Aware'],
    image: '/images/flagship/heirwise.webp',
    imageAlt: 'HeirWise estate planning pipeline homepage',
    href: 'https://heirwise.ca',
  },
  {
    name: 'Livestockr',
    tagline: 'Livestock Processing, Simplified',
    description:
      'One platform for orders, herd tracking, feed monitoring, and customer updates — built for Canadian Prairie farms and abattoirs.',
    badges: ['1,978+ Orders Processed', '98% On-Time Delivery'],
    image: '/images/flagship/livestockr.webp',
    imageAlt: 'Livestockr livestock processing platform homepage',
    href: 'https://livestockr.ca',
  },
  {
    name: 'Valt Health Suite',
    tagline: 'End-to-End Healthcare Intelligence',
    description:
      'An end-to-end healthcare intelligence ecosystem integrating predictive clinical analytics, privacy-engineered data orchestration, and automated care pathway optimization. Prevents avoidable hospital readmissions and improves treatment adherence through real-time decision support.',
    badges: [],
    image: '/images/suites/health.webp',
    imageAlt: 'Valt Health Suite product interface',
    href: 'https://afri-cura.com',
  },
]
