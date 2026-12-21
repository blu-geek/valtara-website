import { useState } from 'react'
import { GlowCard } from './GlowCard'
import { faqItems } from '../data/faq'
import type { FaqItem } from '../data/faq'

export function FaqAccordion({ items = faqItems }: { items?: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <div className="mx-auto mt-10 flex max-w-2xl flex-col gap-3 text-left">
      {items.map((item, i) => {
        const isOpen = openIndex === i
        return (
          <GlowCard key={item.question}>
            <button
              onClick={() => setOpenIndex(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 p-5 text-left"
            >
              <span className="font-heading text-base">{item.question}</span>
              <svg
                className={`h-4 w-4 shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                viewBox="0 0 12 12"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M2 4l4 4 4-4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            {/* Always rendered (hidden when closed) so every answer is in
                the static HTML that non-JS crawlers read. */}
            <p
              hidden={!isOpen}
              className="px-5 pb-5 text-sm leading-relaxed text-black/70"
            >
              {item.answer}
            </p>
          </GlowCard>
        )
      })}
    </div>
  )
}
