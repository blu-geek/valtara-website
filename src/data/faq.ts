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
      'Yes. Valtify fine-tunes an open-weight model on your data and runs it on hardware you own, so your data, the trained weights and the logs stay with you. It runs on the same CPMAI lifecycle as every engagement. See valtara.ai/solutions/private-ai.',
  },
]

// Valtify (pending trademark check). Shown on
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

// /faq: replaces the GoHighLevel-hosted faq.valtara.ai (dead since the GHL
// account was terminated, 2026-12-12). Rebuilt from its 43 questions
// (Digital Minute Book/Legal/GDPR/FAQs.html), dropping the ones that made
// claims Valtara can't support (certifications, ROI, accuracy and uptime
// figures, release dates, pricing tiers) and the retired VALT suite pages.
// Same copy rules as the rest of the site: facts only.
export interface FaqGroup {
  id: string
  heading: string
  items: FaqItem[]
}

export const faqGroups: FaqGroup[] = [
  {
    id: 'about',
    heading: 'About Valtara',
    items: [
      {
        question: 'What is Valtara AI?',
        answer:
          'Valtara AI (Valtara Inc.) is a Saskatchewan-based AI company. We advise organizations on AI readiness, build governed AI and automation for them, run AI on their own hardware with Valtify, and build our own products, such as Bequesta, Livestockr, FinSyt and Curanatics.',
      },
      {
        question: 'Who do you work with?',
        answer:
          'Businesses and organizations of any size that want AI working in production, not just in a demo. Much of our work is in financial services, insurance and estate planning, healthcare, agriculture, and document-heavy operations, but we start from your process, not your industry label.',
      },
      {
        question: 'What makes Valtara different?',
        answer:
          'Every engagement runs the full CPMAI lifecycle, from business understanding to operating the system after launch, with a human in the loop on the decisions that matter. We also build and run our own products, so we design for production rather than for a pitch.',
      },
    ],
  },
  {
    id: 'working-together',
    heading: 'Working together',
    items: [
      {
        question: 'How does an engagement start?',
        answer:
          'Usually with a two-week readiness diagnostic: we assess strategy, data, technology, people, processes and governance, and hand back a prioritized roadmap. From there, a 30-day pilot proves value on one measurable outcome before anything scales. See the sample brief at valtara.ai/sample-readiness-brief.',
      },
      {
        question: 'Can we start small?',
        answer:
          'Yes. The diagnostic and the pilot exist so you can test the value with limited time and budget before committing to a larger build.',
      },
      {
        question: 'Will it work with the systems we already use?',
        answer:
          'That is the goal of every build. We map the systems involved (CRM, ERP, document stores, databases, messaging) during business and data understanding, then integrate through their APIs or through workflow automation, rather than asking you to replace them.',
      },
      {
        question: 'Do you provide training and support after launch?',
        answer:
          'Yes. Handover includes documentation and training for the people who will run the system. Ongoing monitoring, maintenance and support are scoped in the engagement agreement, so you know what is covered.',
      },
      {
        question: 'How is pricing set?',
        answer:
          'Each engagement is scoped and priced after a first conversation, based on what you need built or answered. Book a call or use the contact form, and we will come back with a clear next step.',
      },
      {
        question: 'Can I try something before talking to you?',
        answer:
          'Yes. Our capability demos at valtara.ai/demos show the kinds of systems we build, and Valt, the assistant on this site, can answer questions about our services.',
      },
    ],
  },
  {
    id: 'data-ai',
    heading: 'Data, security and responsible AI',
    items: [
      {
        question: 'How do you protect our data?',
        answer:
          'We use only the data a project needs, keep it in environments agreed with you, limit access to the people doing the work, and return or delete it at the end. Where personal information is involved, a data processing addendum sets this out in writing. Our privacy policy is at valtara.ai/legal/privacy.',
      },
      {
        question: 'Do you hold compliance certifications?',
        answer:
          'We do not claim certifications we do not hold. We design each system around the requirements you work under, such as PIPEDA, provincial health privacy law or the GDPR, document how data moves, and support your own compliance and audit processes.',
      },
      {
        question: 'Will our data be used to train public AI models?',
        answer:
          'No. We do not use client data to train models for anyone else, and we use AI providers under terms that do not allow them to train on what we send. If data must not leave your premises at all, Valtify runs the model on your own hardware.',
      },
      {
        question: 'How do you handle AI accuracy and bias?',
        answer:
          'Through evaluation before anything ships. In the CPMAI model-evaluation phase we test against your own data and agreed acceptance criteria, including how the system behaves for different groups and edge cases, and keep a human in the loop where errors are costly.',
      },
      {
        question: 'Can AI run on our own servers instead of a cloud service?',
        answer:
          'Yes. Valtify fine-tunes an open-weight model on your data and runs it on hardware you own, so your data, the trained weights and the logs stay with you. See valtara.ai/solutions/private-ai.',
      },
    ],
  },
]
