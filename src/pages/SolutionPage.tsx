import { Link, useParams } from 'react-router-dom'
import { Container } from '../components/Container'
import { SectionHeading } from '../components/SectionHeading'
import { Button } from '../components/Button'
import { buttonClasses } from '../components/buttonClasses'
import { GlowCard } from '../components/GlowCard'
import { SuiteCard } from '../components/SuiteCard'
import { useMeta } from '../hooks/useMeta'
import { cpmaiPhases, enterpriseSolutions } from '../data/innovativeSolutions'
import { productSuites } from '../data/productSuites'
import { navCta } from '../data/nav'
import { NotFoundPage } from './NotFoundPage'

// Detail page for one platform capability (Enterprise AI / Workflow
// Automation / Predictive Analytics). One param-driven component; the slug
// is the capability's `id` in src/data/innovativeSolutions.ts. Reached from
// the What We Build sticky cards, the EnterpriseAnalytics detail modals,
// and the Services ▸ Platform Capabilities nav group.
export function SolutionPage() {
  const { slug } = useParams()
  const card = enterpriseSolutions.find((solution) => solution.id === slug)

  if (!card) return <NotFoundPage />
  return <SolutionDetail key={card.id} card={card} />
}

function SolutionDetail({
  card,
}: {
  card: (typeof enterpriseSolutions)[number]
}) {
  useMeta({
    title: `${card.title} | Valtara AI`,
    description: card.heroTagline ?? card.body,
    canonicalPath: `/solutions/${card.id}`,
    image: `/images/og/${card.id}.jpg`,
  })

  const relatedSuites = productSuites.filter(
    (suite) => !suite.unavailable && card.relatedDemos?.includes(suite.name),
  )

  return (
    <>
      <section className="relative overflow-hidden bg-black py-28 text-white md:py-36">
        <div
          aria-hidden="true"
          className="bg-accent-purple/20 pointer-events-none absolute top-0 left-1/4 h-96 w-96 -translate-y-1/2 rounded-full blur-3xl"
        />
        <div
          aria-hidden="true"
          className="bg-brand-blue/20 pointer-events-none absolute right-0 bottom-0 h-72 w-72 translate-y-1/3 rounded-full blur-3xl"
        />
        <Container className="relative grid items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="font-body text-brand-blue text-sm tracking-wide uppercase">
              Platform Capabilities
            </span>
            <h1 className="mt-4 text-[45.28px] leading-[47.09px]">
              {card.title}
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-white/70">
              {card.heroTagline ?? card.body}
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button
                href={navCta.href}
                target="_blank"
                rel="noreferrer"
                variant="primary"
              >
                {navCta.label}
              </Button>
              <Link to="/#contact" className={buttonClasses('ghost')}>
                Talk to Us
              </Link>
            </div>
          </div>
          {(card.detailImage ?? card.image) && (
            <div className="from-accent-purple/60 via-brand-blue/40 to-accent-purple/60 rounded-2xl bg-gradient-to-br p-px shadow-[0_0_40px_-8px_rgba(56,152,236,0.45),0_0_30px_-10px_rgba(124,77,255,0.4)]">
              <img
                src={card.detailImage ?? card.image}
                alt={card.detailImageAlt ?? card.imageAlt ?? ''}
                className="aspect-[3/2] w-full rounded-[15px] object-cover"
              />
            </div>
          )}
        </Container>
      </section>

      <section className="bg-white py-16">
        <Container>
          <p className="text-center text-sm text-black/50">
            Delivered through the full CPMAI lifecycle — the phases this
            capability leans on hardest are highlighted.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-2 gap-y-3">
            {cpmaiPhases.map((phase, i) => {
              const emphasized = card.cpmaiEmphasis?.includes(phase)
              return (
                <span key={phase} className="flex items-center gap-2">
                  <span
                    className={`rounded-full px-3.5 py-1.5 text-sm ${
                      emphasized
                        ? 'from-brand-blue to-accent-purple bg-gradient-to-r text-white'
                        : 'border-border border bg-white text-black/45'
                    }`}
                  >
                    {phase}
                  </span>
                  {i < cpmaiPhases.length - 1 && (
                    <span aria-hidden="true" className="text-black/25">
                      →
                    </span>
                  )}
                </span>
              )
            })}
          </div>
        </Container>
      </section>

      <section className="bg-surface py-24">
        <Container>
          <SectionHeading
            eyebrow="Granular Offerings"
            title="What's inside"
            description={card.body}
          />
          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {card.offerings?.map((offering) => (
              <GlowCard key={offering.title} innerClassName="p-8">
                <h3 className="text-xl leading-snug">{offering.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-black/70">
                  {offering.description}
                </p>
              </GlowCard>
            ))}
          </div>
        </Container>
      </section>

      {relatedSuites.length > 0 && (
        <section className="bg-white py-24">
          <Container>
            <SectionHeading
              eyebrow="Capability Demos"
              title="See it in action"
              description="Functional prototypes that put this capability to work — explore them live."
            />
            <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {relatedSuites.map((suite) => (
                <SuiteCard key={suite.name} suite={suite} />
              ))}
            </div>
          </Container>
        </section>
      )}

      <section className="bg-surface py-24">
        <Container className="text-center">
          <SectionHeading
            eyebrow="Industries"
            title="Where this delivers"
          />
          {card.industries && (
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              {card.industries.map((industry) => (
                <span
                  key={industry}
                  className="border-border rounded-full border bg-white px-4 py-1.5 text-sm text-black/70"
                >
                  {industry}
                </span>
              ))}
            </div>
          )}
          <div className="mt-12 flex justify-center">
            <Button
              href="https://faq.valtara.ai/contact"
              target="_blank"
              rel="noreferrer"
              variant="primary"
            >
              Request a Build
            </Button>
          </div>
        </Container>
      </section>
    </>
  )
}
