import { useEffect, useState } from 'react'
import { Container } from '../components/Container'
import { SectionHeading } from '../components/SectionHeading'
import { JsonLd } from '../components/JsonLd'
import { services } from '../data/services'
import type { Service } from '../data/services'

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

// Think · Build · Ship, the plain-language wrapper around the six CPMAI
// phases. Folded in here from its own section (2026-11-22) so the method is
// stated once, beside the services it governs.
const method = [
  { step: 'Think', phases: 'Business and data understanding' },
  { step: 'Build', phases: 'Data preparation and model building' },
  { step: 'Ship', phases: 'Model evaluation and operationalization' },
]

const idFor = (service: Service) => `services-${service.id}`

/** Panel open/close transition length — keep in sync with duration-500 below. */
const COLLAPSE_MS = 500

// Stacked accordion: one service open at a time. Every panel's content is
// always in the DOM (collapsed with a grid-rows transition and `inert`), so
// the prerendered HTML carries all three services for crawlers, and the
// nav's /#services-<id> links open the matching panel.
export function Services() {
  const [openId, setOpenId] = useState<Service['id']>(services[0].id)

  useEffect(() => {
    function openFromHash() {
      const match = services.find((s) => `#${idFor(s)}` === window.location.hash)
      if (!match) return
      setOpenId(match.id)
      // The panel above may be collapsing (500ms), which moves the target.
      // Scroll once the transition has settled.
      window.clearTimeout(timer)
      timer = window.setTimeout(
        () => document.getElementById(idFor(match))?.scrollIntoView({ block: 'start' }),
        COLLAPSE_MS + 50,
      )
    }
    let timer = 0
    openFromHash()
    window.addEventListener('hashchange', openFromHash)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('hashchange', openFromHash)
    }
  }, [])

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

        <div className="mx-auto mt-12 flex max-w-5xl flex-col gap-4">
          {services.map((service, index) => {
            const open = service.id === openId
            const panelId = `${idFor(service)}-panel`
            const buttonId = `${idFor(service)}-button`
            return (
              <div
                key={service.id}
                id={idFor(service)}
                className={`scroll-mt-28 rounded-2xl bg-gradient-to-br p-px transition-shadow duration-300 ${
                  open
                    ? 'from-accent-purple/60 via-brand-blue/40 to-accent-purple/60 shadow-[0_0_32px_-12px_rgba(56,152,236,0.55)]'
                    : 'from-black/10 to-black/10'
                }`}
              >
                <div className="rounded-[15px] bg-white">
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={open}
                      aria-controls={panelId}
                      onClick={() => setOpenId(service.id)}
                      className="flex w-full items-center gap-4 px-5 py-5 text-left sm:gap-5 md:px-8 md:py-6"
                    >
                      <span
                        aria-hidden="true"
                        className={`font-heading text-sm tabular-nums transition-colors ${
                          open ? 'text-brand-blue' : 'text-black/30'
                        }`}
                      >
                        0{index + 1}
                      </span>
                      <span className="flex min-w-0 flex-1 flex-col">
                        <span className="font-heading text-2xl md:text-3xl">
                          {service.name}
                        </span>
                        <span className="text-brand-blue mt-1 text-sm md:text-base">
                          {service.tagline}
                        </span>
                      </span>
                      <span
                        aria-hidden="true"
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                          open
                            ? 'border-brand-blue bg-brand-blue rotate-45 text-white'
                            : 'border-black/15 text-black/50'
                        }`}
                      >
                        <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none">
                          <path
                            d="M8 2v12M2 8h12"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                          />
                        </svg>
                      </span>
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    inert={!open}
                    className={`grid transition-[grid-template-rows] duration-500 ease-out motion-reduce:transition-none ${
                      open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="grid gap-8 border-t border-black/10 px-5 pt-6 pb-8 md:px-8 lg:grid-cols-[1fr_1.1fr] lg:gap-12">
                        <div>
                          <p className="text-sm leading-relaxed text-black/70">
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
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
