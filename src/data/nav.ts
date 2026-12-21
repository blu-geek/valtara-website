export interface NavItem {
  label: string
  description?: string
  href: string
  external?: boolean
}

export interface NavGroup {
  heading: string
  /** Optional — makes the group heading itself a clickable link. */
  href?: string
  items: NavItem[]
}

export interface NavMenu {
  label: string
  groups: NavGroup[]
}

// Base copy per audit/site-audit.md — Nav section, with Francis's live edits:
// Sectors point at current product properties (curanatics.com, finsyt, bequesta.ca)
// instead of the audited placeholder items.
export const navMenus: NavMenu[] = [
  {
    label: 'Advisory',
    groups: [
      {
        heading: 'Advisory Services',
        items: [
          {
            label: 'AI Enablement',
            description: 'Get your organization ready to actually use AI.',
            href: '/#services-enablement',
          },
          {
            label: 'Readiness Diagnostic & Pilot',
            description:
              'Start here: a two-week diagnostic, then a 30-day pilot.',
            href: '/#start-here',
          },
          {
            label: 'Executive Portfolio',
            description:
              'For leaders: a personal site built to your brand, with booking.',
            href: '/#start-here-leaders',
          },
          {
            label: 'AI Governance',
            description: 'Deploy AI you can explain, control, and defend.',
            href: '/#services-governance',
          },
          {
            label: 'AI Transformation',
            description:
              'Move from isolated pilots to AI woven into how you operate.',
            href: '/#services-transformation',
          },
          {
            label: 'Valtify',
            description:
              'Private AI: your model, fine-tuned and run on your own hardware.',
            href: '/solutions/private-ai',
          },
        ],
      },
      {
        heading: 'Platform Capabilities',
        items: [
          {
            label: 'Enterprise AI',
            description: 'AI that plugs into the systems you already run.',
            href: '/solutions/enterprise-ai',
          },
          {
            label: 'Workflow Automation',
            description: 'Automate the repetitive, keep humans on the judgment calls.',
            href: '/solutions/workflow-automation',
          },
          {
            label: 'Predictive Analytics',
            description: 'Forecast what happens next from what already happened.',
            href: '/solutions/predictive-analytics',
          },
        ],
      },
    ],
  },
  {
    label: 'Products',
    groups: [
      {
        heading: 'Live Products',
        href: '/#products',
        items: [
          {
            label: 'Curanatics (Health)',
            description:
              'Mental health & neuropsychiatric care across Africa — telepsychiatry, AI screening, and real-time translation.',
            href: 'https://curanatics.com',
            external: true,
          },
          {
            label: 'FinSyt (Finance)',
            description: 'AI-driven KYC, Fraud Detection, and Risk Assessment.',
            href: 'https://finsyt.valtara.ai',
            external: true,
          },
          {
            label: 'Bequesta (Estate Planning)',
            description:
              'Outreach Engine, AI Qualification and Email Generation, Personalized Video and CRM Integration.',
            href: 'https://bequesta.ca',
            external: true,
          },
        ],
      },
    ],
  },
  {
    label: 'Resources',
    groups: [
      {
        heading: 'Knowledge Hub',
        href: '/demos',
        items: [
          {
            label: 'Articles',
            description: 'Explore AI advancements.',
            href: 'https://blog.valtara.ai',
            external: true,
          },
          {
            label: 'Demos',
            description: 'Try the AI agents and reference builds we have shipped.',
            href: '/demos',
          },
        ],
      },
      {
        heading: 'Resources',
        items: [
          {
            label: 'Free AI Audit',
            description:
              'Upgrade and stay ahead of competition with our free business audit.',
            href: 'https://apt.valtara.ai',
            external: true,
          },
          {
            label: 'Blogs',
            description: 'Articles with trending AI insights',
            href: 'https://blog.valtara.ai',
            external: true,
          },
          {
            label: 'Podcast',
            description:
              'Analysis and thought provoking debates on burning AI concerns',
            href: 'https://open.spotify.com/show/5QlCRINKbLxHgqUl51esZe',
            external: true,
          },
        ],
      },
      {
        heading: 'Support',
        items: [
          {
            label: 'FAQs',
            description: 'Frequently asked questions',
            href: 'https://faq.valtara.ai',
            external: true,
          },
          {
            label: 'Contact',
            description: 'Reach out to our team',
            href: '/contact',
            external: false,
          },
        ],
      },
    ],
  },
]

export const navCta: NavItem = {
  label: 'Book a Call',
  href: 'https://cal.com/meet-fo/welcome',
  external: true,
}
