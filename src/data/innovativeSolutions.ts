export interface SolutionCard {
  title: string
  body: string
  cta: string
  href: string
  tag?: string
  image?: string
  imageAlt?: string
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

// Copy per audit — "Enterprise AI / Analytics block" (verbatim).
// Images ported from the live site's Webflow CDN (audit follow-up).
export const enterpriseSolutions: SolutionCard[] = [
  {
    title: 'Enterprise AI',
    body: 'Transform your business with AI that evolves with you. Access our specialized AI solution packages tailored to advance your organization toward sophisticated artificial intelligence capabilities.',
    cta: 'Explore now',
    href: '#ai-suites',
    image: '/images/enterprise/office-space.avif',
    imageAlt: 'Interactive office space',
  },
  {
    title: 'Workflow Automation',
    body: 'Enhance efficiency with our smart automation tools.',
    cta: 'Find out more',
    href: '#ai-suites',
    image: '/images/enterprise/robot.avif',
    imageAlt: 'A handy robot',
  },
  {
    title: 'Predictive Analytics',
    body: 'Anticipate trends and make data-driven decisions.',
    cta: 'Start today',
    href: '#ai-suites',
    image: '/images/enterprise/interactive-page.avif',
    imageAlt: 'Interactive page',
  },
]
