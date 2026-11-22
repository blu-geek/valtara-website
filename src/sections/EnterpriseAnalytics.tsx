import { Link } from 'react-router-dom'
import { Container } from '../components/Container'
import { SectionHeading } from '../components/SectionHeading'
import { Accordion } from '../components/Accordion'
import { enterpriseSolutions } from '../data/innovativeSolutions'

// "What We Build": the three capabilities as a dark stacked accordion. The
// detail that used to open in a modal now opens in place — image, offerings,
// and a link to the full /solutions page. Item ids (enterprise-ai,
// workflow-automation, predictive-analytics) are the anchors the footer and
// nav link to, so those links open the matching panel.
export function EnterpriseAnalytics() {
  const items = enterpriseSolutions
    .filter((card) => card.id)
    .map((card) => ({
      id: card.id as string,
      title: card.title,
      subtitle: card.body,
      content: (
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          {card.image && (
            <img
              src={card.image}
              alt={card.imageAlt ?? ''}
              loading="lazy"
              className="aspect-[16/10] w-full rounded-xl object-cover"
            />
          )}
          <div className="flex flex-col">
            {card.offerings && (
              <ul className="flex flex-col divide-y divide-white/10">
                {card.offerings.map((offering) => (
                  <li key={offering.title} className="py-3 first:pt-0">
                    <p className="font-heading text-base">{offering.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-white/60">
                      {offering.description}
                    </p>
                  </li>
                ))}
              </ul>
            )}
            <Link
              to={`/solutions/${card.id}`}
              className="text-brand-blue mt-6 inline-flex min-h-6 items-center self-start text-sm transition-colors hover:text-white"
            >
              View full details →
            </Link>
          </div>
        </div>
      ),
    }))

  return (
    <section className="relative overflow-hidden bg-black py-28 text-white md:py-32">
      <div
        aria-hidden="true"
        className="bg-accent-purple/20 pointer-events-none absolute top-0 left-1/4 h-96 w-96 -translate-y-1/2 rounded-full blur-3xl"
      />
      <Container className="relative">
        <SectionHeading
          eyebrow="Capabilities"
          title="What We Build"
          description="The three capabilities behind every Valtara product and agent. Open one for the detail, or read the full page."
        />
        <Accordion items={items} tone="dark" className="mx-auto mt-14 max-w-5xl" />
      </Container>
    </section>
  )
}
