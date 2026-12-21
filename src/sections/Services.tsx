import { Container } from '../components/Container'
import { SectionHeading } from '../components/SectionHeading'
import { JsonLd } from '../components/JsonLd'
import { Accordion } from '../components/Accordion'
import type { AccordionItem } from '../components/Accordion'
import { services } from '../data/services'
import type { Service } from '../data/services'

// Service JSON-LD for the advisory practices, built only from the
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
    url: service.href
      ? `https://valtara.ai${service.href}`
      : `https://valtara.ai/#services-${service.id}`,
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

// Think · Build · Ship, the plain-language wrapper around the six CPMAI
// phases. Folded in here from its own section (2026-11-22) so the method is
// stated once, beside the services it governs.
const method = [
  { step: 'Think', phases: 'Business and data understanding' },
  { step: 'Build', phases: 'Data preparation and model building' },
  { step: 'Ship', phases: 'Model evaluation and operationalization' },
]

const idFor = (service: Service) => `services-${service.id}`

// Stacked accordion (shared component): one service open at a time; the
// nav's /#services-<id> links open the matching panel.
export function Services() {
  const items: AccordionItem[] = services.map((service) => ({
    id: idFor(service),
    title: service.name,
    subtitle: service.tagline,
    content: (
      <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-12">
        <div>
          <p className="text-sm leading-relaxed text-black/70">{service.description}</p>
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
          {service.href && (
            <a
              href={service.href}
              data-cta="private-ai"
              data-cta-label="homepage_card"
              className="text-brand-blue mt-5 inline-flex min-h-11 items-center text-sm underline-offset-4 hover:underline"
            >
              How {service.name} works →
            </a>
          )}
        </div>
        <ul className="flex flex-col divide-y divide-black/10">
          {service.offerings.map((offering) => (
            <li key={offering.title} className="py-3 first:pt-0 last:pb-0">
              <p className="font-heading text-base">{offering.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-black/60">
                {offering.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    ),
  }))

  return (
    <section id="services" className="bg-surface py-28 md:py-32">
      <JsonLd data={serviceSchema} />
      <Container>
        <SectionHeading
          eyebrow="Advisory Services"
          title="Beyond Software — AI Done Right"
          description="Every engagement runs on Think · Build · Ship: the six phases of CPMAI, a widely used methodology for AI project management, delivered with Agile practices."
        />

        <ol className="mx-auto mt-10 grid max-w-3xl gap-3 sm:grid-cols-3">
          {method.map((m, i) => (
            <li
              key={m.step}
              className="flex items-baseline gap-3 rounded-xl border border-black/10 bg-white px-4 py-3 sm:flex-col sm:gap-1"
            >
              <span className="font-heading text-brand-blue shrink-0 text-sm">
                0{i + 1} · {m.step}
              </span>
              <span className="text-xs text-black/60">{m.phases}</span>
            </li>
          ))}
        </ol>

        <Accordion items={items} numbered className="mx-auto mt-12 max-w-5xl" />
      </Container>
    </section>
  )
}
