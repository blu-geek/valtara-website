export interface FaqItem {
  question: string
  answer: string
}

// Copy per audit/site-audit.md — "FAQ" section (verbatim). 5 of the
// original 6 shown on-page for SEO-visible answers; "What industries
// benefit from AI?" held back as the least differentiated, folded into
// the external FAQ page instead.
export const faqItems: FaqItem[] = [
  {
    question: 'What is Enterprise AI?',
    answer:
      'Enterprise AI integrates advanced algorithms into business processes, optimizing efficiency and decision-making.',
  },
  {
    question: 'How does Workflow Automation work?',
    answer:
      'Workflow Automation streamlines tasks, reducing manual effort and increasing accuracy across operations.',
  },
  {
    question: 'What is Predictive Analytics?',
    answer:
      'Predictive Analytics uses data to forecast trends, helping businesses make informed strategic decisions.',
  },
  {
    question: 'How can AI improve productivity?',
    answer:
      'AI automates routine tasks, freeing up time for strategic initiatives and boosting overall productivity.',
  },
  {
    question: 'Why choose our AI solutions?',
    answer:
      'Our AI solutions are tailored to meet your unique business needs, ensuring seamless integration and maximum impact.',
  },
]
