import { useSyncExternalStore } from 'react'
import { Container } from '../components/Container'
import { SectionHeading } from '../components/SectionHeading'
import { Button } from '../components/Button'
import { GlowCard } from '../components/GlowCard'
import { FaqAccordion } from '../components/FaqAccordion'
import { JsonLd } from '../components/JsonLd'
import { useMeta } from '../hooks/useMeta'
import { cpmaiPhases } from '../data/innovativeSolutions'
import { navCta } from '../data/nav'
import { privateAiFaqItems } from '../data/faq'
import {
  PRIVATE_AI_NAME,
  PRIVATE_AI_PATH,
  PRIVATE_AI_TOPIC,
  activePrivateAiHero,
  previewPrivateAiHeroFromQuery,
  privateAiFit,
  privateAiMeta,
  privateAiOwned,
  privateAiPhases,
  privateAiProblem,
  privateAiRetainer,
  privateAiStack,
  privateAiSubhead,
} from '../data/privateAi'

// /solutions/private-ai: Valtara Private AI (working name, pending a
// trademark check; not announced). Uses the SolutionPage layout (dark hero,
// CPMAI strip, GlowCard grids, closing CTA) with the sections this offering
// needs. Its own route sits before solutions/:slug in src/App.tsx.
//
// CTAs carry data-cta="private-ai": ConversionTracking sends
// private_ai_cta_click for them. The contact link preselects the
// "private-ai" topic, which is what lands in leads.topic.

const noopSubscribe = () => () => {}
const contactHref = `/contact?topic=${PRIVATE_AI_TOPIC}`

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: privateAiFaqItems.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: { '@type': 'Answer', text: item.answer },
  })),
}

function Ctas({ tone }: { tone: 'dark' | 'light' }) {
  return (
    <div className="flex flex-wrap gap-4">
      <Button
        href={navCta.href}
        target="_blank"
        rel="noreferrer"
        variant="primary"
        data-cta="private-ai"
        data-cta-label="book_call"
      >
        {navCta.label}
      </Button>
      {tone === 'dark' ? (
        <Button
          href={contactHref}
          variant="ghost"
          data-cta="private-ai"
          data-cta-label="contact"
        >
          Share your project
        </Button>
      ) : (
        <a
          href={contactHref}
          data-cta="private-ai"
          data-cta-label="contact"
          className="text-brand-blue inline-flex min-h-11 items-center px-2 underline-offset-4 hover:underline"
        >
          Share your project
        </a>
      )}
    </div>
  )
}

export function PrivateAiPage() {
  useMeta({
    title: privateAiMeta.title,
    description: privateAiMeta.description,
    canonicalPath: PRIVATE_AI_PATH,
  })

  // PREVIEW SWITCH (temporary, see previewPrivateAiHeroFromQuery): the
  // prerender snapshot is always the active headline, so hydration matches;
  // the browser snapshot honours ?hero=.
  const hero = useSyncExternalStore(
    noopSubscribe,
    () => previewPrivateAiHeroFromQuery() ?? activePrivateAiHero,
    () => activePrivateAiHero,
  )

  return (
    <>
      <JsonLd data={faqSchema} />

      {/* Hero */}
      <section
        data-track-section="private-ai-hero"
        className="relative overflow-hidden bg-black py-28 text-white md:py-36"
      >
        <div
          aria-hidden="true"
          className="bg-accent-purple/20 pointer-events-none absolute top-0 left-1/4 h-96 w-96 -translate-y-1/2 rounded-full blur-3xl"
        />
        <div
          aria-hidden="true"
          className="bg-brand-blue/20 pointer-events-none absolute right-0 bottom-0 h-72 w-72 translate-y-1/3 rounded-full blur-3xl"
        />
        <Container className="relative max-w-4xl">
          <span className="font-body text-brand-blue text-sm tracking-wide uppercase">
            Advisory · {PRIVATE_AI_NAME}
          </span>
          <h1 className="mt-4 text-[45.28px] leading-[47.09px]">
            {hero.headline}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/70">
            {privateAiSubhead}
          </p>
          <div className="mt-10">
            <Ctas tone="dark" />
          </div>
        </Container>
      </section>

      {/* Problem */}
      <section className="bg-white py-24">
        <Container>
          <div className="mx-auto max-w-3xl">
            <span className="font-body text-brand-blue text-sm tracking-wide uppercase">
              The problem
            </span>
            <h2 className="mt-4 text-[34px] leading-[38px] md:text-[45.28px] md:leading-[47.09px]">
              {privateAiProblem.title}
            </h2>
            {privateAiProblem.body.map((p) => (
              <p key={p} className="mt-6 leading-relaxed text-black/70">
                {p}
              </p>
            ))}
          </div>
        </Container>
      </section>

      {/* What you own */}
      <section className="bg-surface py-24">
        <Container>
          <SectionHeading
            eyebrow="What you own"
            title="Your data, your weights, your logs"
            description="Six things stay under your control from the first phase to the last."
          />
          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {privateAiOwned.map((item) => (
              <GlowCard key={item.title} innerClassName="p-8">
                <h3 className="text-xl leading-snug">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-black/70">
                  {item.description}
                </p>
              </GlowCard>
            ))}
          </div>
        </Container>
      </section>

      {/* Delivery phases mapped to CPMAI */}
      <section className="bg-white py-24">
        <Container>
          <SectionHeading
            eyebrow="How it is delivered"
            title="Six phases, one per CPMAI step"
            description="The same lifecycle as every Valtara engagement, applied to a model you will own and run."
          />
          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-2 gap-y-3">
            {cpmaiPhases.map((phase, i) => (
              <span key={phase} className="flex items-center gap-2">
                <span className="from-brand-blue to-accent-purple rounded-full bg-gradient-to-r px-3.5 py-1.5 text-sm text-white">
                  {phase}
                </span>
                {i < cpmaiPhases.length - 1 && (
                  <span aria-hidden="true" className="text-black/25">
                    →
                  </span>
                )}
              </span>
            ))}
          </div>
          <ol className="mx-auto mt-14 grid max-w-5xl gap-6 md:grid-cols-2 lg:grid-cols-3">
            {privateAiPhases.map((phase, i) => (
              <li
                key={phase.name}
                className="flex flex-col rounded-2xl border border-black/10 p-6"
              >
                <span className="font-heading text-brand-blue text-sm">
                  0{i + 1} · {phase.name}
                </span>
                <span className="mt-1 text-xs text-black/45">
                  CPMAI: {phase.cpmai}
                </span>
                <p className="mt-4 text-sm leading-relaxed text-black/70">
                  {phase.description}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Stack in plain words */}
      <section className="bg-surface py-24">
        <Container>
          <div className="mx-auto max-w-4xl">
            <SectionHeading
              eyebrow="The stack"
              title="What runs on your hardware"
              description="Each layer in plain words. Specific tools are chosen per engagement."
            />
            <dl className="mt-12 flex flex-col divide-y divide-black/10 rounded-2xl bg-white px-6">
              {privateAiStack.map((s) => (
                <div
                  key={s.layer}
                  className="grid gap-1 py-5 sm:grid-cols-[180px_1fr] sm:gap-6"
                >
                  <dt className="font-heading text-base">{s.layer}</dt>
                  <dd className="text-sm leading-relaxed text-black/70">
                    {s.plain}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      {/* Who it suits */}
      <section className="bg-white py-24">
        <Container>
          <div className="mx-auto grid max-w-5xl gap-12 lg:grid-cols-2">
            <div>
              <span className="font-body text-brand-blue text-sm tracking-wide uppercase">
                Who it suits
              </span>
              <h2 className="mt-4 text-[34px] leading-[38px]">
                A good fit when
              </h2>
              <ul className="mt-6 flex flex-col gap-3">
                {privateAiFit.suits.map((s) => (
                  <li
                    key={s}
                    className="flex gap-3 text-sm leading-relaxed text-black/70"
                  >
                    <span aria-hidden="true" className="text-brand-blue">
                      ✓
                    </span>
                    {s}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-surface rounded-2xl p-8">
              <h2 className="text-[28px] leading-[32px]">Not yet, if</h2>
              <ul className="mt-6 flex flex-col gap-3">
                {privateAiFit.notYet.map((s) => (
                  <li
                    key={s}
                    className="flex gap-3 text-sm leading-relaxed text-black/70"
                  >
                    <span aria-hidden="true" className="text-black/35">
                      –
                    </span>
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* After go-live retainer */}
      <section className="bg-black py-24 text-white">
        <Container>
          <div className="mx-auto grid max-w-5xl gap-12 lg:grid-cols-[1fr_1.1fr]">
            <div>
              <span className="font-body text-brand-blue text-sm tracking-wide uppercase">
                Retainer
              </span>
              <h2 className="mt-4 text-[34px] leading-[38px] md:text-[45.28px] md:leading-[47.09px]">
                {privateAiRetainer.title}
              </h2>
              <p className="mt-6 leading-relaxed text-white/70">
                {privateAiRetainer.intro}
              </p>
              <p className="mt-4 text-sm text-white/50">
                {privateAiRetainer.note}
              </p>
            </div>
            <ul className="flex flex-col divide-y divide-white/10 self-center">
              {privateAiRetainer.items.map((item) => (
                <li
                  key={item}
                  className="py-4 text-white/85 first:pt-0 last:pb-0"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section className="bg-surface py-24">
        <Container className="max-w-3xl text-center">
          <p className="text-brand-blue text-sm tracking-wide uppercase">
            FAQs
          </p>
          <h2 className="mt-4 text-[45.28px] leading-[47.09px]">
            Private AI questions
          </h2>
          <FaqAccordion items={privateAiFaqItems} />
        </Container>
      </section>

      {/* CTA */}
      <section data-track-section="private-ai-cta" className="bg-white py-24">
        <Container className="flex max-w-3xl flex-col items-center text-center">
          <h2 className="text-[34px] leading-[38px] md:text-[45.28px] md:leading-[47.09px]">
            Have data that has to stay in house?
          </h2>
          <p className="mt-6 max-w-xl text-black/70">
            Tell us the task and where the data lives. We will tell you honestly
            whether a private model is the right tool.
          </p>
          <div className="mt-10">
            <Ctas tone="light" />
          </div>
        </Container>
      </section>
    </>
  )
}
