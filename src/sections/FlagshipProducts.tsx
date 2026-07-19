import { Container } from '../components/Container'
import { SectionHeading } from '../components/SectionHeading'
import { Button } from '../components/Button'
import { flagshipProducts } from '../data/flagshipProducts'
import type { FlagshipProduct } from '../data/flagshipProducts'

// Browser-chrome frame around a product screenshot: traffic-light dots +
// a slim URL bar showing the product's real domain, wrapped in the sitewide
// gradient glow trim. Hover lifts and intensifies the glow (GlowCard's
// treatment, adapted — the frame needs its own inner chrome, so it doesn't
// reuse the component directly).
function BrowserFrame({ product }: { product: FlagshipProduct }) {
  const domain = product.href.replace(/^https?:\/\//, '')

  return (
    <div className="group from-accent-purple/60 via-brand-blue/40 to-accent-purple/60 rounded-2xl bg-gradient-to-br p-px transition-transform duration-300 ease-out hover:-translate-y-1">
      <div className="overflow-hidden rounded-[15px] bg-white/90 backdrop-blur-xl transition-shadow duration-300 group-hover:shadow-[0_0_36px_-8px_rgba(56,152,236,0.55),0_0_28px_-10px_rgba(124,77,255,0.5)]">
        <div className="border-border flex items-center gap-3 border-b bg-surface px-4 py-2.5">
          <span className="flex gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          </span>
          <span className="border-border flex-1 truncate rounded-full border bg-white px-3 py-0.5 text-xs text-black/50">
            {domain}
          </span>
        </div>
        <img
          src={product.image}
          alt={product.imageAlt}
          loading="lazy"
          className="aspect-[16/10] w-full object-cover object-top"
        />
      </div>
    </div>
  )
}

// Alternating full-width showcase bands — one per flagship product, image
// side swapping left/right down the page. These are the live proof points,
// so each gets real editorial weight instead of a uniform card grid.
export function FlagshipProducts() {
  return (
    <section className="bg-white py-32">
      <Container>
        <SectionHeading
          eyebrow="Live Products"
          title="Built by Valtara AI"
          description="Four real products, live or launching now — not mockups. Each one is a full standalone platform serving its own market."
        />
        <div className="mt-20 flex flex-col gap-24">
          {flagshipProducts.map((product, index) => (
            <div
              key={product.name}
              className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16"
            >
              <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                <BrowserFrame product={product} />
              </div>
              <div className="flex flex-col items-start">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-heading text-3xl">{product.name}</h3>
                  {product.badges.map((badge) => (
                    <span
                      key={badge}
                      className="bg-accent-lime/30 rounded-full px-2.5 py-1 text-xs text-black/70"
                    >
                      {badge}
                    </span>
                  ))}
                </div>
                <p className="text-brand-blue mt-3">{product.tagline}</p>
                <p className="mt-4 leading-relaxed text-black/70">
                  {product.description}
                </p>
                <Button
                  href={product.href}
                  target="_blank"
                  rel="noreferrer"
                  variant="primary"
                  className="mt-8"
                >
                  Explore {product.name} →
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
