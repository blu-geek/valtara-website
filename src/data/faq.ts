export interface FaqItem {
  question: string
  answer: string
}

// Base questions per audit/site-audit.md — "FAQ" section, reworked to
// carry the CPMAI lifecycle language Valtara actually builds with
// (Business Understanding → Data Understanding → Data Preparation →
// Model Building → Model Evaluation → Model Operationalization).
// "How can AI improve productivity?" was the least differentiated of the
// originals — replaced by the CPMAI methodology question.
export const faqItems: FaqItem[] = [
  {
    question: 'What is CPMAI, and why does Valtara build with it?',
    answer:
      'CPMAI (Cognitive Project Management for AI) is the industry-standard lifecycle for AI projects: Business Understanding, Data Understanding, Data Preparation, Model Building, Model Evaluation, and Model Operationalization. We run every build through it because most AI projects fail at the edges — starting without a defined business outcome, or stopping at a model that never gets operationalized. CPMAI closes both gaps.',
  },
  {
    question: 'What is Enterprise AI?',
    answer:
      'Enterprise AI integrates advanced algorithms into the systems you already run — CRM, ERP, data warehouse. Done the CPMAI way, that starts with business and data understanding before any integration work, so the AI is wired to a defined outcome rather than bolted on and hoped for.',
  },
  {
    question: 'How does Workflow Automation work?',
    answer:
      'Workflow Automation streamlines repetitive tasks while keeping humans on the judgment calls. We scope it in the business-understanding phase — mapping where work actually stalls — then build, evaluate against that baseline, and operationalize with approval gates and monitoring in place.',
  },
  {
    question: 'What is Predictive Analytics?',
    answer:
      'Predictive Analytics forecasts what happens next from your own historical data. It leans hardest on the middle of the CPMAI lifecycle — data understanding, preparation, and honest model evaluation — because a forecast is only as good as the data behind it and the scrutiny applied before anyone acts on it.',
  },
  {
    question: 'Why choose our AI solutions?',
    answer:
      'Because every engagement runs the full CPMAI lifecycle — from business understanding through model operationalization — not just the model-building part. You get AI tied to a business outcome, evaluated before it ships, and operated with monitoring after it does.',
  },
]
