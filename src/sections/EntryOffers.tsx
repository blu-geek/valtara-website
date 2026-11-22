import { Link } from 'react-router-dom'
import { Container } from '../components/Container'
import { SectionHeading } from '../components/SectionHeading'
import { Button } from '../components/Button'
import { GlowCard } from '../components/GlowCard'
import { entryOffers, executivePortfolio } from '../data/entryOffers'

// "Start here" entry point for cold visitors, split by who the work is for:
//  - For your organization: two fixed-scope Enablement offers. The diagnostic
//    routes into the live Organizations intake; the pilot books a scoping call.
//  - For you, as a leader: the Executive Portfolio, with a choice of three
//    intake editions (C-Suite, Founders, Entrepreneurs).
// Splitting by audience first keeps each buyer to one clear next step.
// No prices are shown (see entryOffers.ts).

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="mt-6 flex flex-col gap-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-sm leading-relaxed text-black/70">
          <span
            aria-hidden="true"
            className="bg-brand-blue mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
          />
          {item}
        </li>
      ))}
    </ul>
  )
}

function GroupHeading({ id, title, line }: { id: string; title: string; line: string }) {
  return (
    <div className="flex flex-col gap-2 border-b border-black/10 pb-4">
      <h3 id={id} className="font-heading text-2xl">
        {title}
      </h3>
      <p className="text-sm text-black/60">{line}</p>
    </div>
  )
}

export function EntryOffers() {
  return (
    <section id="start-here" className="bg-white py-32">
      <Container>
        <SectionHeading
          eyebrow="Start Here"
          title="Choose Your Starting Point"
          description="Two paths, depending on who the work is for. Each starts with a short intake, and scope and fee are agreed before any work starts."
        />

        {/* For your organization */}
        <div
          id="start-here-organizations"
          aria-labelledby="start-here-organizations-title"
          role="group"
          className="mt-16 scroll-mt-28"
        >
          <GroupHeading
            id="start-here-organizations-title"
            title="For your organization"
            line="Not sure where AI fits yet? A two-week diagnostic shows where you stand. A 30-day pilot tests one use case with a real team."
          />

          <div className="mt-8 grid gap-8 lg:grid-cols-2">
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
                <h4 className="font-heading mt-4 text-3xl">{offer.name}</h4>
                <p className="mt-2 text-sm leading-relaxed text-black/70">
                  {offer.summary}
                </p>

                <Bullets items={offer.includes} />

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
                    <div className="flex flex-col gap-1">
                      <span className="text-sm text-black/60">
                        {offer.price ?? 'Fixed scope · fixed fee'}
                      </span>
                      {offer.secondary && (
                        <Link
                          to={offer.secondary.href}
                          className="text-brand-blue inline-flex min-h-6 items-center text-sm underline-offset-4 hover:underline"
                        >
                          {offer.secondary.label} →
                        </Link>
                      )}
                    </div>
                    <Button
                      href={offer.cta.href}
                      {...(offer.cta.external
                        ? { target: '_blank', rel: 'noreferrer' }
                        : {})}
                      variant="primary"
                    >
                      {offer.cta.label}
                    </Button>
                  </div>
                </div>
              </GlowCard>
            ))}
          </div>

          <p className="mx-auto mt-8 max-w-2xl text-center text-sm text-black/60">
            The diagnostic starts with an intake for your leadership team and
            each business unit. We reply with a scoped proposal. The pilot
            follows the diagnostic.
          </p>
        </div>

        {/* For you, as a leader */}
        <div
          id="start-here-leaders"
          aria-labelledby="start-here-leaders-title"
          role="group"
          className="mt-20 scroll-mt-28"
        >
          <GroupHeading
            id="start-here-leaders-title"
            title="For you, as a leader"
            line="For executives, founders, and entrepreneurs who want a personal site that works as hard as they do."
          />

          <GlowCard
            id="start-here-executive-portfolio"
            className="mt-8"
            innerClassName="p-8 lg:p-10"
          >
            <div className="grid gap-10 lg:grid-cols-2">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-brand-blue text-sm tracking-wide uppercase">
                    Personal brand
                  </span>
                  <span className="bg-accent-lime/30 rounded-full px-3 py-1 text-xs text-black/70">
                    {executivePortfolio.timeline}
                  </span>
                </div>
                <h4 className="font-heading mt-4 text-3xl">
                  {executivePortfolio.name}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-black/70">
                  {executivePortfolio.summary}
                </p>
                <Bullets items={executivePortfolio.includes} />
              </div>

              <div className="flex flex-col">
                <p className="text-sm text-black/60">
                  Choose the intake that fits you. Each one opens in a new tab.
                </p>
                <ul className="mt-4 flex flex-col gap-3">
                  {executivePortfolio.editions.map((edition) => (
                    <li key={edition.id}>
                      <a
                        href={edition.href}
                        target="_blank"
                        rel="noreferrer"
                        className="hover:border-brand-blue/60 flex items-center justify-between gap-4 rounded-xl border border-black/10 px-5 py-4 transition-colors"
                      >
                        <span className="flex flex-col">
                          <span className="font-heading text-lg">
                            {edition.label} intake
                          </span>
                          <span className="text-sm text-black/60">
                            {edition.description}
                          </span>
                        </span>
                        <span aria-hidden="true" className="text-brand-blue text-xl">
                          →
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
                <p className="mt-auto pt-6 text-sm text-black/60">
                  Fixed scope · fixed fee. We reply with a proposal after your
                  intake.
                </p>
              </div>
            </div>
          </GlowCard>
        </div>
      </Container>
    </section>
  )
}
