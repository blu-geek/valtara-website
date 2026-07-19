import { Link } from 'react-router-dom'
import { Container } from '../components/Container'
import { SectionHeading } from '../components/SectionHeading'
import { buttonClasses } from '../components/buttonClasses'
import { innovativeSolutions } from '../data/innovativeSolutions'

// Sticky 3-layer fold, ported from the original valtara.ai section: every
// panel is `sticky` at the same top offset inside one flex column, so each
// subsequent panel scrolls up in normal flow and folds over the one before
// it. Panels 2+ are translucent with backdrop-blur, so the incoming layer
// frosts over the outgoing one — same as the original's ix-backdrop-filter-
// blur cards. Pure CSS; no scroll listeners.
export function InnovativeSolutions() {
  return (
    <section id="solutions" className="bg-surface py-32">
      <Container>
        <SectionHeading
          eyebrow="Innovative AI Solutions"
          title="What We Build"
        />
        <div className="mt-16 flex flex-col gap-16">
          {innovativeSolutions.map((card, index) => (
            <div
              key={card.title}
              className="sticky top-24 rounded-[29px] bg-gradient-to-br from-accent-purple/60 via-brand-blue/40 to-accent-purple/60 p-px shadow-[0_0_28px_-10px_rgba(56,152,236,0.4),0_0_22px_-12px_rgba(124,77,255,0.35)]"
            >
              <div
                className={`grid items-center gap-8 rounded-[28px] p-6 md:grid-cols-2 md:p-10 ${
                  index === 0 ? 'bg-white' : 'bg-white/80 backdrop-blur-xl'
                }`}
              >
                {card.image && (
                  <img
                    src={card.image}
                    alt={card.imageAlt ?? ''}
                    loading="lazy"
                    className={`aspect-[3/2] w-full rounded-2xl object-cover ${
                      index % 2 === 1 ? 'md:order-2' : ''
                    }`}
                  />
                )}
                <div className="flex flex-col items-start">
                  {card.eyebrow && (
                    <span className="font-body text-brand-blue text-sm tracking-wide uppercase">
                      {card.eyebrow}
                    </span>
                  )}
                  <h3 className="mt-3 text-3xl leading-tight md:text-4xl">
                    {card.title}
                  </h3>
                  <p className="mt-4 leading-relaxed text-black/70">
                    {card.body}
                  </p>
                  {card.tag && (
                    <span className="bg-brand-blue/10 text-brand-blue mt-4 rounded-full px-3 py-1 text-xs">
                      {card.tag}
                    </span>
                  )}
                  <Link to={card.href} className={buttonClasses('primary', 'mt-8')}>
                    {card.cta}
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
