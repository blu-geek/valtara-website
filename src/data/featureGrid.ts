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
// - "Enterprise AI" / "Workflow Automation" / "Predictive Analytics &
//   Dashboards" cards removed (final-touches pass) — the same three concepts
//   were already covered, with more visual weight, by InnovativeSolutions
//   and EnterpriseAnalytics above; keeping them here made the same pitch a
//   third time in one continuous scroll.
export const features: Feature[] = [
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
