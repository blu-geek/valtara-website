import { Container } from '../components/Container'
import { Button } from '../components/Button'
import { features } from '../data/featureGrid'

export function FeatureGrid() {
  return (
    <section className="bg-surface py-32">
      <Container>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="border-border flex flex-col rounded-2xl border bg-white p-8"
            >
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
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
