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
// Sectors point at current product properties (curanatics.com, finsyt, heirwise.ca)
// instead of the audited placeholder items.
export const navMenus: NavMenu[] = [
  {
    label: 'Discover',
    groups: [
      {
        heading: 'AI Innovations',
        items: [
          {
            label: 'AI Suite',
            description: 'Transform operations with AI insights.',
            href: '/#ai-suites',
          },
          {
            label: 'Dashboard Analytics',
            description: 'Predict trends with data intelligence.',
            href: '/#solutions',
          },
        ],
      },
      {
        heading: 'Sectors',
        items: [
          {
            label: 'Health',
            description:
              'Mental health & neuropsychiatric care across Africa — telepsychiatry, AI screening, and real-time translation.',
            href: 'https://curanatics.com',
            external: true,
          },
          {
            label: 'Finance',
            description: 'AI-driven KYC, Fraud Detection, and Risk Assessment.',
            href: 'https://finsyt.valtara.ai',
            external: true,
          },
          {
            label: 'Estate Planning',
            description:
              'Outreach Engine, AI Qualification and Email Generation, Personalized Video and CRM Integration.',
            href: 'https://heirwise.ca',
            external: true,
          },
        ],
      },
    ],
  },
  {
    label: 'Services',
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
    label: 'Explore',
    groups: [
      {
        heading: 'Knowledge Hub',
        href: '/#ai-suites',
        items: [
          {
            label: 'Articles',
            description: 'Explore AI advancements.',
            href: 'https://blog.valtara.ai',
            external: true,
          },
          {
            label: 'Interactive',
            description: 'Experience our demos.',
            href: '/#ai-suites',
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
            href: 'https://faq.valtara.ai/contact',
            external: true,
          },
        ],
      },
    ],
  },
]

export const navCta: NavItem = {
  label: 'Book a Demo',
  href: 'https://www.calendly.com/f_o/30min',
  external: true,
}
