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
      'CPMAI (Cognitive Project Management for AI) is a widely used lifecycle for AI projects: Business Understanding, Data Understanding, Data Preparation, Model Building, Model Evaluation, and Model Operationalization. We run every build through it because most AI projects fail at the edges — starting without a defined business outcome, or stopping at a model that never gets operationalized. CPMAI closes both gaps.',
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
  {
    question: 'Can AI run on our own servers instead of a cloud service?',
    answer:
      'Yes. Valtara Private AI fine-tunes an open-weight model on your data and runs it on hardware you own, so your data, the trained weights and the logs stay with you. It runs on the same CPMAI lifecycle as every engagement. See valtara.ai/solutions/private-ai.',
  },
]

// Valtara Private AI (working name, pending trademark check). Shown on
// /solutions/private-ai with FAQPage JSON-LD, and read by Valt through the
// prerendered page. Same copy rules as src/data/privateAi.ts: no client
// names, outcomes, timelines, prices or compliance claims.
export const privateAiFaqItems: FaqItem[] = [
  {
    question: 'Does it really run on our own servers?',
    answer:
      'Yes. The fine-tuned model and the software that serves it are installed on hardware you own, inside your network. Your staff and apps send requests to it there, not to an outside AI service.',
  },
  {
    question: 'Does our data ever leave the building?',
    answer:
      'The system is designed so it does not: prompts, documents, answers and logs stay on your systems. Where build work needs access to your data, how and where that happens is agreed with you in writing before it starts, and recorded in the data map.',
  },
  {
    question: 'What hardware do we need?',
    answer:
      'It depends on the task and the size of model it needs. We size it with you in the Map phase, against the task you chose. It can be servers you already run or new ones you buy; either way, they are yours.',
  },
  {
    question: 'Who maintains the model after go-live?',
    answer:
      'Your IT team runs it day to day, with a runbook from the handover. An optional after go-live retainer adds monitoring, scheduled re-evaluation, retraining on new data and updates to the model server.',
  },
  {
    question: 'How much does it cost?',
    answer:
      'It depends on the task, the data and the hardware, so there is no fixed price. Share your project details through the contact form or book a call, and we will scope it with you.',
  },
]
