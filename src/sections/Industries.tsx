import { Container } from '../components/Container'
import { SectionHeading } from '../components/SectionHeading'
import { GlowCard } from '../components/GlowCard'
import { industries } from '../data/industries'

export function Industries() {
  return (
    <section id="industries" className="bg-surface py-32">
      <Container>
        <SectionHeading
          eyebrow="Industries We Serve"
          title="Built for Regulated, Real-World Operations"
          description="Not generic AI for everyone — each product is built around the specific compliance and operational realities of the industry it serves. The sectors below are a few of the industries we build for, among others."
        />
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry) => {
            const cardProps = industry.href
              ? industry.href.startsWith('http')
                ? { href: industry.href, target: '_blank', rel: 'noreferrer' }
                : { href: industry.href }
              : {}
            return (
              <GlowCard key={industry.name} innerClassName="p-8" {...cardProps}>
                <h3 className="text-xl leading-snug">{industry.name}</h3>
                <p className="mt-2 text-xs tracking-wide text-brand-blue uppercase">
                  {industry.compliance}
                </p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-black/70">
                  {industry.description}
                </p>
                {industry.href && (
                  <span className="mt-6 text-sm text-brand-blue">
                    {industry.linkLabel} →
                  </span>
                )}
              </GlowCard>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
