import { Container } from '../components/Container'
import { SectionHeading } from '../components/SectionHeading'
import { Button } from '../components/Button'
import { GlowCard } from '../components/GlowCard'
import { OfferingsCarousel } from '../components/OfferingsCarousel'
import { JsonLd } from '../components/JsonLd'
import { services } from '../data/services'

// Service JSON-LD for the three advisory practices, built only from the
// copy rendered below (src/data/services.ts). Deliberately no ratings,
// reviews, prices, or certifications — nothing the page doesn't say.
const serviceSchema = {
  '@context': 'https://schema.org',
  '@graph': services.map((service) => ({
    '@type': 'Service',
    '@id': `https://valtara.ai/#services-${service.id}`,
    name: service.name,
    serviceType: service.name,
    slogan: service.tagline,
    description: service.description,
    url: `https://valtara.ai/#services-${service.id}`,
    provider: {
      '@type': 'Organization',
      name: 'Valtara AI',
      url: 'https://valtara.ai',
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `${service.name} offerings`,
      itemListElement: service.offerings.map((offering) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: offering.title,
          description: offering.description,
        },
      })),
    },
  })),
}

// Credential framing is deliberately institutional, not personal — same
// principle as the Footer trust strip (real AWS/GCP certifications stated
// as fact, not "our founder chose AWS"). Our Think | Build | Ship process
// (see ThinkBuildShip.tsx) is grounded in CPMAI and Agile methodology; the
// badges below state that alignment, not an individual's certification.
export function Services() {
  return (
    <section id="services" className="bg-surface py-32">
      <JsonLd data={serviceSchema} />
      <Container>
        <SectionHeading
          eyebrow="Advisory Services"
          title="Beyond Software — AI Done Right"
          description="Our Think · Build · Ship process is grounded in CPMAI — a widely used methodology for AI project management — and Agile delivery practices, so every engagement moves fast without cutting corners."
        />
        <div className="mt-6 flex justify-center gap-3">
          <span className="rounded-full bg-accent-lime/30 px-3 py-1 text-xs text-black/70">
            CPMAI-Aligned
          </span>
          <span className="rounded-full bg-accent-lime/30 px-3 py-1 text-xs text-black/70">
            Agile-Driven
          </span>
        </div>

        <div className="mt-16 flex flex-col gap-12">
          {services.map((service) => (
            <GlowCard
              key={service.id}
              id={`services-${service.id}`}
              innerClassName="p-8 lg:p-10"
            >
              <div className="grid gap-8 lg:grid-cols-2">
                <div>
                  <h3 className="font-heading text-3xl">{service.name}</h3>
                  <p className="mt-2 text-brand-blue">{service.tagline}</p>
                  <p className="mt-4 text-sm leading-relaxed text-black/70">
                    {service.description}
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    <span className="text-xs text-black/40">CPMAI phases:</span>
                    {service.cpmaiPhases.map((phase) => (
                      <span
                        key={phase}
                        className="bg-brand-blue/10 text-brand-blue rounded-full px-2.5 py-1 text-xs"
                      >
                        {phase}
                      </span>
                    ))}
                  </div>
                </div>
                <OfferingsCarousel offerings={service.offerings} />
              </div>
            </GlowCard>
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
