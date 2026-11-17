import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Container } from '../components/Container'
import { SectionHeading } from '../components/SectionHeading'
import { Modal } from '../components/Modal'
import { enterpriseSolutions } from '../data/innovativeSolutions'
import type { SolutionCard } from '../data/innovativeSolutions'

function DetailModal({
  card,
  onClose,
}: {
  card: SolutionCard | null
  onClose: () => void
}) {
  return (
    <Modal open={card !== null} onClose={onClose}>
      {card && (
        <>
          {card.image && (
            <img
              src={card.image}
              alt={card.imageAlt ?? ''}
              className="-mx-8 -mt-8 mb-6 h-40 w-[calc(100%+4rem)] object-cover"
            />
          )}
          <h3 className="font-heading text-2xl">{card.title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-black/70">
            {card.body}
          </p>
          {card.offerings && (
            <ul className="mt-6 flex flex-col gap-4">
              {card.offerings.map((offering) => (
                <li key={offering.title}>
                  <p className="font-heading text-sm">{offering.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-black/70">
                    {offering.description}
                  </p>
                </li>
              ))}
            </ul>
          )}
          {card.id && (
            <Link
              to={`/solutions/${card.id}`}
              onClick={onClose}
              className="text-brand-blue mt-8 inline-block text-sm transition-colors hover:text-accent-purple"
            >
              View full details →
            </Link>
          )}
        </>
      )}
    </Modal>
  )
}

export function EnterpriseAnalytics() {
  const [lead, ...rest] = enterpriseSolutions
  const [openCard, setOpenCard] = useState<SolutionCard | null>(null)

  return (
    <section className="relative overflow-hidden bg-black py-32 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/4 h-96 w-96 -translate-y-1/2 rounded-full bg-accent-purple/20 blur-3xl"
      />
      <Container className="relative">
        <SectionHeading
          eyebrow="Capabilities"
          title="What We Build"
          description="The three capabilities behind every Valtara product and agent. Open one for the detail, or read the full page."
        />
        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          <div
            id={lead.id}
            className="flex flex-col overflow-hidden rounded-2xl bg-white/5"
          >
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
              <button
                onClick={() => setOpenCard(lead)}
                className="text-brand-blue mt-8 self-start text-left transition-colors hover:text-white"
              >
                {lead.cta} →
              </button>
            </div>
          </div>
          <div className="flex flex-col gap-8">
            {rest.map((card) => (
              <div
                key={card.title}
                id={card.id}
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
                  <button
                    onClick={() => setOpenCard(card)}
                    className="text-brand-blue mt-5 inline-block text-left transition-colors hover:text-white"
                  >
                    {card.cta} →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
      <DetailModal card={openCard} onClose={() => setOpenCard(null)} />
    </section>
  )
}
