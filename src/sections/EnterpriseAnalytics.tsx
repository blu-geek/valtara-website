import { Container } from '../components/Container'
import { SectionHeading } from '../components/SectionHeading'
import {
  OrchestrationGraphic,
  PipelineGraphic,
  ForecastGraphic,
} from '../components/ConceptGraphics'
import { enterpriseSolutions } from '../data/innovativeSolutions'

const graphics = {
  'enterprise-ai': OrchestrationGraphic,
  'workflow-automation': PipelineGraphic,
  'predictive-analytics': ForecastGraphic,
}

export function EnterpriseAnalytics() {
  const [lead, ...rest] = enterpriseSolutions
  const LeadGraphic = graphics[lead.id as keyof typeof graphics]

  return (
    <section className="relative overflow-hidden bg-black py-32 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/4 h-96 w-96 -translate-y-1/2 rounded-full bg-accent-purple/20 blur-3xl"
      />
      <Container className="relative">
        <SectionHeading title="Discover our AI-driven solutions" />
        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          <div
            id={lead.id}
            className="flex flex-col overflow-hidden rounded-2xl bg-white/5"
          >
            <div className="h-64 w-full p-8 text-white/80">
              {LeadGraphic && <LeadGraphic />}
            </div>
            <div className="flex flex-1 flex-col justify-between p-10 pt-0">
              <div>
                <h3 className="text-3xl">{lead.title}</h3>
                <p className="mt-4 leading-relaxed text-white/70">
                  {lead.body}
                </p>
                {lead.concepts && (
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {lead.concepts.map((concept) => (
                      <li
                        key={concept}
                        className="rounded-full bg-white/10 px-3 py-1 text-xs text-white/70"
                      >
                        {concept}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <a
                href={lead.href}
                className="text-brand-blue mt-8 self-start transition-colors hover:text-white"
              >
                {lead.cta} →
              </a>
            </div>
          </div>
          <div className="flex flex-col gap-8">
            {rest.map((card) => {
              const CardGraphic = graphics[card.id as keyof typeof graphics]
              return (
                <div
                  key={card.title}
                  id={card.id}
                  className="flex overflow-hidden rounded-2xl bg-white/5"
                >
                  {CardGraphic && (
                    <div className="hidden w-40 shrink-0 p-4 text-white/80 sm:block">
                      <CardGraphic />
                    </div>
                  )}
                  <div className="p-10">
                    <h3 className="text-2xl">{card.title}</h3>
                    <p className="mt-3 text-white/70">{card.body}</p>
                    {card.concepts && (
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {card.concepts.map((concept) => (
                          <li
                            key={concept}
                            className="rounded-full bg-white/10 px-3 py-1 text-xs text-white/70"
                          >
                            {concept}
                          </li>
                        ))}
                      </ul>
                    )}
                    <a
                      href={card.href}
                      className="text-brand-blue mt-5 inline-block transition-colors hover:text-white"
                    >
                      {card.cta} →
                    </a>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </Container>
    </section>
  )
}
