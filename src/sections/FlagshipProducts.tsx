import { Container } from '../components/Container'
import { SectionHeading } from '../components/SectionHeading'
import { GlowCard } from '../components/GlowCard'
import { flagshipProducts } from '../data/flagshipProducts'

export function FlagshipProducts() {
  return (
    <section className="bg-white py-32">
      <Container>
        <SectionHeading
          eyebrow="Live Products"
          title="Built by Valtara AI"
          description="Four real products, live or launching now — not mockups. Each one is a full standalone platform serving its own market."
        />
        <div className="mt-16 grid gap-8 md:grid-cols-2">
          {flagshipProducts.map((product) => (
            <GlowCard
              key={product.name}
              href={product.href}
              target="_blank"
              rel="noreferrer"
            >
              <img
                src={product.image}
                alt={product.imageAlt}
                loading="lazy"
                className="h-56 w-full border-b border-border object-cover object-top"
              />
              <div className="flex flex-1 flex-col p-8">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-heading text-2xl">{product.name}</h3>
                  {product.badges.map((badge) => (
                    <span
                      key={badge}
                      className="rounded-full bg-accent-lime/30 px-2.5 py-1 text-xs text-black/70"
                    >
                      {badge}
                    </span>
                  ))}
                </div>
                <p className="mt-2 text-sm text-brand-blue">{product.tagline}</p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-black/70">
                  {product.description}
                </p>
                <span className="mt-6 text-sm text-brand-blue transition-colors group-hover:text-black">
                  Explore {product.name} →
                </span>
              </div>
            </GlowCard>
          ))}
        </div>
      </Container>
    </section>
  )
}
