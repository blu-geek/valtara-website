// Content for /solutions/private-ai (src/pages/PrivateAiPage.tsx).
//
// "Valtara Private AI" is a working name, pending a trademark check
// (2026-12-21), and the offering is not announced yet. Copy rules for this
// file: no client names, outcomes, timelines, prices or compliance claims.
// Describe what the client owns and how delivery runs, nothing more.

export const PRIVATE_AI_NAME = 'Valtara Private AI'
export const PRIVATE_AI_PATH = '/solutions/private-ai'
/** Lead topic, stored in the Supabase `leads.topic` column. */
export const PRIVATE_AI_TOPIC = 'private-ai'

export const privateAiMeta = {
  // Must match the /solutions/private-ai entry in scripts/prerender.mjs.
  title: 'Valtara Private AI | Valtara AI',
  description:
    'Models fine-tuned on your data and run on your own hardware. You own the data, the trained weights and the logs.',
}

export interface PrivateAiHero {
  id: string
  headline: string
}

export const privateAiHeroes = {
  yours: { id: 'yours', headline: 'Your model. Your hardware. Your data.' },
  building: { id: 'building', headline: 'AI that never leaves the building.' },
  own: { id: 'own', headline: 'Own the model, not just the licence.' },
} satisfies Record<string, PrivateAiHero>

export const activePrivateAiHero: PrivateAiHero = privateAiHeroes.yours

// PREVIEW SWITCH (temporary): open the page with ?hero=yours, ?hero=building
// or ?hero=own to compare headlines. Read in the browser only, after
// hydration, so the prerendered HTML always carries the active headline.
// REMOVE before production, with the homepage switch in src/data/hero.ts.
export function previewPrivateAiHeroFromQuery(): PrivateAiHero | null {
  if (typeof window === 'undefined') return null
  const key = new URLSearchParams(window.location.search).get('hero')
  return key && key in privateAiHeroes
    ? privateAiHeroes[key as keyof typeof privateAiHeroes]
    : null
}

export const privateAiSubhead =
  'We fine-tune an open-weight model on your data and run it on hardware you own. The data, the trained weights and the logs stay with you.'

export const privateAiProblem = {
  title: 'The data you most want AI to use is the data you can least send out',
  body: [
    'Hosted AI services are quick to start with. But every prompt, document and answer passes through someone else’s systems, under their terms, and the model you get better at using is still theirs.',
    'For records your policies, contracts or clients say must stay in house, that trade-off can rule AI out entirely. A private model changes the question from “can we send this?” to “how do we run this ourselves?”',
  ],
}

export interface Owned {
  title: string
  description: string
}

// "What you own": the four data questions from the brief (storage, flow,
// lineage, movement), plus the two things a hosted service keeps for itself.
export const privateAiOwned: Owned[] = [
  {
    title: 'Storage',
    description:
      'Your data stays on storage you control. We document where each source lives before any training starts.',
  },
  {
    title: 'Flow',
    description:
      'A written map of how data reaches the model, which systems it passes through, and where answers go.',
  },
  {
    title: 'Lineage',
    description:
      'A record of which data trained which version of the model, so any answer can be traced back to what shaped it.',
  },
  {
    title: 'Movement',
    description:
      'Rules for when data may move, who can move it and how that is logged, agreed with you up front.',
  },
  {
    title: 'Weights',
    description:
      'The fine-tuned model weights are yours, stored on your hardware, within the terms of the base model’s licence.',
  },
  {
    title: 'Logs',
    description:
      'Prompts, answers and access logs are written to your systems, kept for as long as your policy says.',
  },
]

export interface Phase {
  name: string
  cpmai: string
  description: string
}

// Delivery phases, one per CPMAI phase (src/data/innovativeSolutions.ts).
export const privateAiPhases: Phase[] = [
  {
    name: 'Scope',
    cpmai: 'Business Understanding',
    description:
      'Pick one task worth a private model, who will use it, what a good answer looks like, and what must never leave your network.',
  },
  {
    name: 'Map',
    cpmai: 'Data Understanding',
    description:
      'Find the data that task needs and map its storage, flow, lineage and movement. Size the hardware against the task.',
  },
  {
    name: 'Prepare',
    cpmai: 'Data Preparation',
    description:
      'Clean and label the data on your premises, and set aside an evaluation set the model never trains on.',
  },
  {
    name: 'Fine-tune',
    cpmai: 'Model Building',
    description:
      'Choose an open-weight base model whose licence fits your use, then fine-tune it on your hardware.',
  },
  {
    name: 'Evaluate',
    cpmai: 'Model Evaluation',
    description:
      'Test the model against your evaluation set and the bar agreed in Scope, with people from your team reviewing the answers.',
  },
  {
    name: 'Run',
    cpmai: 'Model Operationalization',
    description:
      'Serve the model inside your network with access control, logging and monitoring, then hand over the runbook.',
  },
]

export interface StackLayer {
  layer: string
  plain: string
}

export const privateAiStack: StackLayer[] = [
  {
    layer: 'Base model',
    plain:
      'An open-weight model: one whose trained files you can download, keep and run yourself, chosen for your task and its licence.',
  },
  {
    layer: 'Fine-tuning',
    plain:
      'Extra training on your own examples, so the model learns your terms, formats and the way your team answers.',
  },
  {
    layer: 'Your documents',
    plain:
      'A search index over your files, so answers can quote the source they came from instead of relying on memory alone.',
  },
  {
    layer: 'Model server',
    plain:
      'Software on your machines that runs the model and answers requests from your apps and staff.',
  },
  {
    layer: 'Access and logs',
    plain:
      'Sign-in through your existing accounts, permissions per team, and a log of who asked what and when.',
  },
  {
    layer: 'Monitoring',
    plain:
      'Checks that flag when answers drift from the standard set in evaluation, so someone looks before it matters.',
  },
]

export const privateAiFit = {
  suits: [
    'Your policies, contracts or clients mean the data cannot go to an outside AI service.',
    'There is one clear, repeated task you want done well, not a general chatbot.',
    'You want to own the trained model, not rent access to one.',
    'You have, or can get, servers to run it and an IT team to keep them running.',
  ],
  notYet: [
    'You want to try AI on a few tasks first. A hosted pilot is a quicker way to learn what works.',
    'The data for the task is scattered or unlabelled. Start with a readiness diagnostic.',
  ],
}

export const privateAiRetainer = {
  title: 'After go-live',
  intro:
    'A model is not finished when it ships. Your data, your rules and the task itself change. An optional retainer keeps the model doing the job it was built for.',
  items: [
    'Monitoring answers against the evaluation standard',
    'Re-evaluation on a schedule you set',
    'Retraining on new data, with lineage kept up to date',
    'Updates to the model server and its dependencies',
    'Support for your IT team',
  ],
  note: 'Scope and terms are set per engagement.',
}
