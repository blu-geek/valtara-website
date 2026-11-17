import { useEffect, useRef, useState } from 'react'
import type { ServiceOffering } from '../data/services'

const ADVANCE_INTERVAL_MS = 5000

interface OfferingsCarouselProps {
  offerings: ServiceOffering[]
}

// Auto-advancing carousel through a service's granular offerings, paired
// with manual dot navigation. Same interaction shape as Hero.tsx's
// slideshow (interval + crossfade) and ProductSuites.tsx's marquee
// (pause on hover/focus) — reused here rather than reinvented.
export function OfferingsCarousel({ offerings }: OfferingsCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    if (paused) return
    intervalRef.current = setInterval(() => {
      setActiveIndex((i) => (i + 1) % offerings.length)
    }, ADVANCE_INTERVAL_MS)
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [paused, offerings.length])

  return (
    <div
      className="rounded-2xl border border-border bg-surface p-8"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="relative min-h-[7rem]">
        {offerings.map((offering, i) => (
          <div
            key={offering.title}
            className={`transition-opacity duration-500 motion-reduce:transition-none ${
              i === activeIndex
                ? 'opacity-100'
                : 'pointer-events-none absolute inset-0 opacity-0'
            }`}
            aria-hidden={i !== activeIndex}
          >
            <h4 className="font-heading text-lg">{offering.title}</h4>
            <p className="mt-2 text-sm leading-relaxed text-black/70">
              {offering.description}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-3 flex gap-2">
        {offerings.map((offering, i) => (
          <button
            key={offering.title}
            onClick={() => setActiveIndex(i)}
            aria-label={`Show ${offering.title}`}
            aria-current={i === activeIndex}
            className="group flex-1 py-3"
          >
            <span
              className={`block h-2 rounded-full transition-colors ${
                i === activeIndex ? 'bg-brand-blue' : 'bg-border'
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  )
}
