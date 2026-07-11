import { Container } from '../components/Container'
import { SectionHeading } from '../components/SectionHeading'
import { Button } from '../components/Button'
import { innovativeSolutions } from '../data/innovativeSolutions'

export function InnovativeSolutions() {
  return (
    <section id="solutions" className="bg-surface py-32">
      <Container>
        <SectionHeading
          eyebrow="Innovative AI Solutions"
          title="Transforming Business with AI"
        />
        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {innovativeSolutions.map((card) => (
            <div
              key={card.title}
              className="flex flex-col rounded-2xl border border-border bg-white p-8"
            >
              {card.tag && (
                <span className="mb-4 self-start rounded-full bg-brand-blue/10 px-3 py-1 text-xs text-brand-blue">
                  {card.tag}
                </span>
              )}
              <h3 className="text-2xl leading-snug">{card.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-black/70">
                {card.body}
              </p>
              <div className="mt-6">
                <Button href={card.href} variant="primary">
                  {card.cta}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}