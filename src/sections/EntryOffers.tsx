import { Container } from '../components/Container'
import { SectionHeading } from '../components/SectionHeading'
import { Button } from '../components/Button'
import { GlowCard } from '../components/GlowCard'
import { entryOffers, enablementIntakeUrl } from '../data/entryOffers'

// "Start here" entry point for cold visitors: two fixed-scope offers that
// route into the live AI-First Enablement intake. Sits directly after the
// advisory Services section and reuses its card, chip, and CPMAI styling.
// No prices are shown until Francis sets them (see entryOffers.ts).
export function EntryOffers() {
  return (
    <section id="start-here" className="bg-white py-32">
      <Container>
        <SectionHeading
          eyebrow="Start Here"
          title="Two Fixed-Scope Ways to Begin"
          description="Not sure where AI fits yet? Start small. A two-week diagnostic shows where you stand. A 30-day pilot tests one use case with a real team. Scope and fee are agreed before any work starts."
        />

        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          {entryOffers.map((offer) => (
            <GlowCard
              key={offer.id}
              id={`start-here-${offer.id}`}
              innerClassName="p-8 lg:p-10"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="text-brand-blue text-sm tracking-wide uppercase">
                  {offer.step}
                </span>
                <span className="bg-accent-lime/30 rounded-full px-3 py-1 text-xs text-black/70">
                  {offer.duration}
                </span>
              </div>
              <h3 className="font-heading mt-4 text-3xl">{offer.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-black/70">
                {offer.summary}
              </p>

              <ul className="mt-6 flex flex-col gap-3">
                {offer.includes.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 text-sm leading-relaxed text-black/70"
                  >
                    <span
                      aria-hidden="true"
                      className="bg-brand-blue mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                    />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap items-center gap-2">
                <span className="text-xs text-black/40">CPMAI phases:</span>
                {offer.cpmaiPhases.map((phase) => (
                  <span
                    key={phase}
                    className="bg-brand-blue/10 text-brand-blue rounded-full px-2.5 py-1 text-xs"
                  >
                    {phase}
                  </span>
                ))}
              </div>

              <div className="mt-auto pt-8">
                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-black/10 pt-6">
                  <span className="text-sm text-black/60">
                    {offer.price ?? 'Fixed scope · fixed fee'}
                  </span>
                  <Button
                    href={enablementIntakeUrl}
                    target="_blank"
                    rel="noreferrer"
                    variant="primary"
                  >
                    Request a scoped proposal
                  </Button>
                </div>
              </div>
            </GlowCard>
          ))}
        </div>

        <p className="mx-auto mt-10 max-w-2xl text-center text-sm text-black/60">
          Both start with a short intake for your leadership team. We reply
          with a scoped proposal. The pilot follows the diagnostic.
        </p>
      </Container>
    </section>
  )
}
