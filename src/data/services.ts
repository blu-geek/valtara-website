export interface ServiceOffering {
  title: string
  description: string
}

export interface Service {
  id: 'enablement' | 'governance' | 'transformation'
  name: string
  tagline: string
  description: string
  /** CPMAI lifecycle phases this service line is anchored in. */
  cpmaiPhases: string[]
  offerings: ServiceOffering[]
}

// Advisory service lines, backed by Francis's CPMAI (Cognitive Project
// Management for AI) and AITP (AI Transformation Professional)
// certifications — distinct from the software products/prototypes
// elsewhere on the site. Granular offerings reflect standard practice in
// each discipline (CPMAI methodology, AI governance frameworks like the
// NIST AI RMF and EU AI Act, and enterprise AI transformation playbooks),
// not invented jargon.
export const services: Service[] = [
  {
    id: 'enablement',
    name: 'AI Enablement',
    tagline: 'Get your organization ready to actually use AI.',
    description:
      'Most AI initiatives stall before they start — not from a lack of ambition, but a lack of readiness. This is where the CPMAI lifecycle begins: business understanding before build, and an honest read of whether your data can support the outcome you want. We assess where you stand, close the gaps, and stand up your first working pilots.',
    cpmaiPhases: ['Business Understanding', 'Data Understanding', 'Data Preparation'],
    offerings: [
      {
        title: 'AI Readiness Assessment',
        description:
          "A structured evaluation of your data, tooling, and team's capacity to adopt AI — before you commit budget to it.",
      },
      {
        title: 'Data & Infrastructure Audit',
        description:
          'A clear-eyed review of what your data can actually support today, and what needs to change first.',
      },
      {
        title: 'Tool & Vendor Selection',
        description:
          'Cut through the noise of the AI tooling market with a shortlist matched to your actual use case and budget.',
      },
      {
        title: 'Team Upskilling & Training',
        description:
          'Hands-on training that gets your team fluent in the tools and workflows they will actually use.',
      },
      {
        title: 'Pilot Program Design',
        description:
          'A scoped, low-risk pilot built to prove value fast and create the case for wider rollout.',
      },
    ],
  },
  {
    id: 'governance',
    name: 'AI Governance',
    tagline: 'Deploy AI you can explain, control, and defend.',
    description:
      "AI without governance is a liability waiting to surface — in an audit, a regulator's inquiry, or a customer's complaint. Governance is why CPMAI treats model evaluation as its own phase, not a checkbox: every model is measured against the business goal it was built for before it goes anywhere near production. We build that policy and oversight layer before it becomes a problem.",
    cpmaiPhases: ['Model Building', 'Model Evaluation'],
    offerings: [
      {
        title: 'AI Risk & Compliance Framework',
        description:
          'A practical risk framework mapped to your industry, not a generic template that ignores how you actually operate.',
      },
      {
        title: 'Model Bias & Fairness Audits',
        description:
          'Independent review of your models for bias and disparate impact, with concrete remediation steps.',
      },
      {
        title: 'Regulatory Alignment',
        description:
          'Alignment with the regulations that actually apply to you — from the EU AI Act to sector-specific rules.',
      },
      {
        title: 'Explainability & Documentation Standards',
        description:
          'Documentation practices that let you explain any AI decision, to a regulator or a customer, on request.',
      },
      {
        title: 'Governance Board & Oversight Structure',
        description:
          'A governance structure sized to your organization — clear ownership, not a committee that never meets.',
      },
    ],
  },
  {
    id: 'transformation',
    name: 'AI Transformation',
    tagline: 'Move from isolated pilots to AI woven into how you operate.',
    description:
      'A successful pilot is not a transformation. The last CPMAI phase — model operationalization — is where most initiatives quietly die, because deploying a model and running it as part of the business are different disciplines. We help you take what works and scale it: across teams, processes, and the business itself.',
    cpmaiPhases: ['Model Operationalization'],
    offerings: [
      {
        title: 'AI Strategy & Roadmapping',
        description:
          'A prioritized roadmap that sequences AI initiatives against real business impact, not novelty.',
      },
      {
        title: 'Business Process Reengineering',
        description:
          'Rebuilding the workflows around your AI systems, not just bolting AI onto processes built for a world without it.',
      },
      {
        title: 'Change Management & Adoption',
        description:
          'The organizational work that determines whether a rollout sticks — communication, training, and incentives aligned to the change.',
      },
      {
        title: 'Cross-Functional AI Integration',
        description:
          'Connecting AI initiatives across departments so they compound instead of operating as disconnected pilots.',
      },
      {
        title: 'Scaling from Pilot to Production',
        description:
          'The infrastructure, monitoring, and operational discipline that turns a promising pilot into a production system.',
      },
    ],
  },
]
