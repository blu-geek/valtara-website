import { Container } from '../components/Container'
import { SectionHeading } from '../components/SectionHeading'
import { Button } from '../components/Button'
import { OfferingsCarousel } from '../components/OfferingsCarousel'
import { services } from '../data/services'

export function Services() {
  return (
    <section id="services" className="bg-surface py-32">
      <Container>
        <SectionHeading
          eyebrow="Advisory Services"
          title="Beyond Software — AI Done Right"
          description="Led by Francis Ogbogu — CPMAI & AITP (AI Transformation Professional) Certified."
        />
        <div className="mt-6 flex justify-center gap-3">
          <span className="rounded-full bg-accent-lime/30 px-3 py-1 text-xs text-black/70">
            CPMAI Certified
          </span>
          <span className="rounded-full bg-accent-lime/30 px-3 py-1 text-xs text-black/70">
            AITP Certified
          </span>
        </div>

        <div className="mt-16 flex flex-col gap-12">
          {services.map((service) => (
            <div
              key={service.id}
              id={`services-${service.id}`}
              className="grid gap-8 rounded-2xl border border-border bg-white p-8 lg:grid-cols-2 lg:p-10"
            >
              <div>
                <h3 className="font-heading text-3xl">{service.name}</h3>
                <p className="mt-2 text-brand-blue">{service.tagline}</p>
                <p className="mt-4 text-sm leading-relaxed text-black/70">
                  {service.description}
                </p>
              </div>
              <OfferingsCarousel offerings={service.offerings} />
            </div>
          ))}
        </div>

        <div className="mt-16 flex justify-center">
          <Button
            href="https://www.calendly.com/f_o/30min"
            target="_blank"
            rel="noreferrer"
            variant="primary"
          >
            Book a Strategy Call
          </Button>
        </div>
      </Container>
    </section>
  )
}
