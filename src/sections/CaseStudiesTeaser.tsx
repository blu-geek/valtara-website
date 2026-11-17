import { Container } from '../components/Container'
import { SectionHeading } from '../components/SectionHeading'
import { GlowCard } from '../components/GlowCard'
import { publishedCaseStudies } from '../data/caseStudies'

// Homepage proof teaser. Renders nothing at all until at least one case
// study is marked `verified: true` in src/data/caseStudies.ts — no empty
// shell, no "coming soon" placeholder on the live site.
export function CaseStudiesTeaser() {
  if (publishedCaseStudies.length === 0) return null

  return (
    <section id="case-studies" className="bg-white py-32">
      <Container>
        <SectionHeading
          eyebrow="Case Studies"
          title="Proof, Not Promises"
          description="Real engagements, measured results, and clients who agreed to be named."
        />
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {publishedCaseStudies.map((study) => (
            <GlowCard
              key={study.slug}
              href={`/case-studies/${study.slug}`}
              innerClassName="p-8"
            >
              <p className="text-xs tracking-wide text-brand-blue uppercase">
                {study.industry}
              </p>
              <h3 className="mt-2 text-xl leading-snug">{study.title}</h3>
              <p className="mt-1 text-sm text-black/50">{study.client}</p>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-black/70">
                {study.summary}
              </p>
              <span className="mt-6 text-sm text-brand-blue">Read the case study →</span>
            </GlowCard>
          ))}
        </div>
      </Container>
    </section>
  )
}
