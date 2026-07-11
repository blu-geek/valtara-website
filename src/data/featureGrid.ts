export interface Feature {
  title: string
  body: string
  cta?: string
  href?: string
}

// Adapted from audit/site-audit.md — "Feature grid" section. Deviations from
// verbatim (per Francis: adjust in line with best practices):
// - Copy tightened to benefit-led, outcome-first phrasing (brand voice rules)
// - "Dynamic Design" card dropped — it described the website itself, a
//   Webflow template leftover — replaced with "Human-in-the-Loop by Design",
//   drawn from Valtara's core positioning (compliance, explainability,
//   precision) already stated in the hero.
export const features: Feature[] = [
  {
    title: 'Enterprise AI',
    body: 'AI-driven insights and automation tailored to your operations — built to enhance productivity from day one and evolve with your business.',
  },
  {
    title: 'Workflow Automation',
    body: 'Simplify complex processes and cut manual effort. Intuitive automation tools that deliver efficiency you can measure.',
  },
  {
    title: 'Predictive Analytics',
    body: 'Make informed decisions before the market moves. Data-driven forecasts that keep your business ahead of the curve.',
  },
  {
    title: 'Analytics Dashboard',
    body: 'Track performance at a glance. Comprehensive monitoring that shows what your AI is doing and where to optimize.',
  },
  {
    title: 'Valtbot Communication Widget',
    body: 'Your AI-powered assistant, on every channel. Seamless interaction and support for your customers and your team.',
  },
  {
    title: 'Custom Integrations',
    body: 'Your stack, connected. Integrations built for your specific business requirements — not a one-size-fits-all platform.',
  },
  {
    title: 'Human-in-the-Loop by Design',
    body: 'Compliance, explainability, and precision in every system. AI you can explain, control, and trust.',
  },
]