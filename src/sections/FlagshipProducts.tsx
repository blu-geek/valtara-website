import { Container } from '../components/Container'
import { SectionHeading } from '../components/SectionHeading'
import { Button } from '../components/Button'
import { BrowserFrame } from '../components/BrowserFrame'
import { flagshipProducts } from '../data/flagshipProducts'

// Sticky card stack: each flagship product is a card that pins under the
// nav while the next one slides up over it, leaving a thin ledge of every
// card above. Pure CSS (position: sticky), so it prerenders as-is and needs
// no scroll listeners. Stacking switches on only when the viewport is tall
// enough for a whole card (min-height 720px); on shorter screens, such as
// small phones in landscape, the cards sit in a plain list so nothing is
// ever cut off behind the nav.
const STACK_TOP = 96 // px — clears the floating nav
const LEDGE = 18 // px of each earlier card left visible

export function FlagshipProducts() {
  return (
    <section id="products" className="bg-white py-28 md:py-32">
      <Container>
        <SectionHeading
          eyebrow="Live Products"
          title="Built by Valtara AI"
          description="Four real products, live or launching now — not mockups. Each one is a full standalone platform built for its own market."
        />
        <ol className="mx-auto mt-16 flex max-w-5xl flex-col gap-8 [@media(min-height:720px)]:gap-10">
          {flagshipProducts.map((product, index) => (
            <li
              key={product.name}
              style={{ top: STACK_TOP + index * LEDGE }}
              className="[@media(min-height:720px)]:sticky"
            >
              <article className="rounded-3xl border border-black/10 bg-white p-5 shadow-[0_-12px_40px_-24px_rgba(0,0,0,0.35)] sm:p-8">
                <div className="grid items-center gap-6 md:grid-cols-[1fr_1.15fr] md:gap-10">
                  <div className="order-2 flex flex-col items-start md:order-1">
                    <div className="flex items-center gap-3">
                      <span className="font-heading text-brand-blue text-sm tabular-nums">
                        0{index + 1}
                      </span>
                      <h3 className="font-heading text-2xl sm:text-3xl">{product.name}</h3>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {product.badges.map((badge) => (
                        <span
                          key={badge}
                          className="bg-accent-lime/30 rounded-full px-2.5 py-1 text-xs text-black/70"
                        >
                          {badge}
                        </span>
                      ))}
                    </div>
                    <p className="text-brand-blue mt-4 text-sm sm:text-base">
                      {product.tagline}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-black/70">
                      {product.description}
                    </p>
                    <Button
                      href={product.href}
                      target="_blank"
                      rel="noreferrer"
                      variant="primary"
                      className="mt-6"
                    >
                      Explore {product.name} →
                    </Button>
                  </div>
                  <div className="order-1 md:order-2">
                    <BrowserFrame
                      image={product.image}
                      imageAlt={product.imageAlt}
                      label={product.href.replace(/^https?:\/\//, '')}
                    />
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}
