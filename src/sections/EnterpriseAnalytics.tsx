import { Container } from '../components/Container'
import { SectionHeading } from '../components/SectionHeading'
import { enterpriseSolutions } from '../data/innovativeSolutions'

export function EnterpriseAnalytics() {
  const [lead, ...rest] = enterpriseSolutions

  return (
    <section className="bg-black py-32 text-white">
      <Container>
        <SectionHeading title="Discover our AI-driven solutions" />
        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          <div className="flex flex-col justify-between rounded-2xl bg-white/5 p-10">
            <div>
              <h3 className="text-3xl">{lead.title}</h3>
              <p className="mt-4 leading-relaxed text-white/70">{lead.body}</p>
            </div>
            <a
              href={lead.href}
              className="mt-8 self-start text-brand-blue transition-colors hover:text-white"
            >
              {lead.cta} →
            </a>
          </div>
          <div className="flex flex-col gap-8">
            {rest.map((card) => (
              <div key={card.title} className="rounded-2xl bg-white/5 p-10">
                <h3 className="text-2xl">{card.title}</h3>
                <p className="mt-3 text-white/70">{card.body}</p>
                <a
                  href={card.href}
                  className="mt-5 inline-block text-brand-blue transition-colors hover:text-white"
                >
                  {card.cta} →
                </a>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}