import { Container } from '../components/Container'
import { SectionHeading } from '../components/SectionHeading'
import { Button } from '../components/Button'
import { BrowserFrame } from '../components/BrowserFrame'
import { flagshipProducts } from '../data/flagshipProducts'

// Alternating full-width showcase bands — one per flagship product, image
// side swapping left/right down the page. These are the live proof points,
// so each gets real editorial weight instead of a uniform card grid.
export function FlagshipProducts() {
  return (
    <section id="products" className="bg-white py-32">
      <Container>
        <SectionHeading
          eyebrow="Live Products"
          title="Built by Valtara AI"
          description="Four real products, live or launching now — not mockups. Each one is a full standalone platform built for its own market."
        />
        <div className="mt-20 flex flex-col gap-24">
          {flagshipProducts.map((product, index) => (
            <div
              key={product.name}
              className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16"
            >
              <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                <BrowserFrame
                  image={product.image}
                  imageAlt={product.imageAlt}
                  label={product.href.replace(/^https?:\/\//, '')}
                />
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
