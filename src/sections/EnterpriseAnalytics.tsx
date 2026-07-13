import { Container } from '../components/Container'
import { SectionHeading } from '../components/SectionHeading'
import { enterpriseSolutions } from '../data/innovativeSolutions'

export function EnterpriseAnalytics() {
  const [lead, ...rest] = enterpriseSolutions

  return (
    <section className="relative overflow-hidden bg-black py-32 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/4 h-96 w-96 -translate-y-1/2 rounded-full bg-accent-purple/20 blur-3xl"
      />
      <Container className="relative">
        <SectionHeading title="Discover our AI-driven solutions" />
        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          <div className="flex flex-col overflow-hidden rounded-2xl bg-white/5">
            {lead.image && (
              <img
                src={lead.image}
                alt={lead.imageAlt ?? ''}
                loading="lazy"
                className="h-64 w-full object-cover"
              />
            )}
            <div className="flex flex-1 flex-col justify-between p-10">
              <div>
                <h3 className="text-3xl">{lead.title}</h3>
                <p className="mt-4 leading-relaxed text-white/70">
                  {lead.body}
                </p>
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
            {rest.map((card) => (
              <div
                key={card.title}
                className="flex overflow-hidden rounded-2xl bg-white/5"
              >
                {card.image && (
                  <img
                    src={card.image}
                    alt={card.imageAlt ?? ''}
                    loading="lazy"
                    className="hidden w-40 shrink-0 object-cover sm:block"
                  />
                )}
                <div className="p-10">
                  <h3 className="text-2xl">{card.title}</h3>
                  <p className="mt-3 text-white/70">{card.body}</p>
                  <a
                    href={card.href}
                    className="text-brand-blue mt-5 inline-block transition-colors hover:text-white"
                  >
                    {card.cta} →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
