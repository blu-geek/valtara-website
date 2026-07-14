import { Container } from '../components/Container'
import { Button } from '../components/Button'
import { GlowCard } from '../components/GlowCard'
import { features } from '../data/featureGrid'

export function FeatureGrid() {
  return (
    <section className="bg-surface py-32">
      <Container>
        <div className="grid gap-6 sm:grid-cols-3">
          {features.map((feature) => (
            <GlowCard key={feature.title} innerClassName="p-8">
              <h3 className="text-xl leading-snug">{feature.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-black/70">
                {feature.body}
              </p>
              {feature.cta && feature.href && (
                <div className="mt-6">
                  <Button
                    href={feature.href}
                    target="_blank"
                    rel="noreferrer"
                    variant="primary"
                  >
                    {feature.cta}
                  </Button>
                </div>
              )}
            </GlowCard>
          ))}
        </div>
      </Container>
    </section>
  )
}
