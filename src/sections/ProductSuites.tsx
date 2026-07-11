import { Container } from '../components/Container'
import { SectionHeading } from '../components/SectionHeading'
import { Button } from '../components/Button'
import { productSuites } from '../data/productSuites'
import type { ProductSuite } from '../data/productSuites'

function SuiteCard({ suite }: { suite: ProductSuite }) {
  return (
    <a
      href={suite.href}
      {...(suite.href.startsWith('http')
        ? { target: '_blank', rel: 'noreferrer' }
        : {})}
      className="flex w-[340px] shrink-0 flex-col rounded-2xl border border-border bg-white p-8 transition-shadow hover:shadow-lg sm:w-[380px]"
    >
      <h3 className="text-xl uppercase leading-snug">{suite.name}</h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-black/70">
        {suite.description}
      </p>
      <span className="mt-6 text-sm text-brand-blue">Learn more →</span>
    </a>
  )
}

// Animated marquee carousel: the card strip is rendered twice and slides
// left by 50% on a loop, so the second copy replaces the first seamlessly.
// Pauses on hover so cards stay readable and clickable.
export function ProductSuites() {
  return (
    <section id="ai-suites" className="overflow-hidden bg-surface py-32">
      <Container>
        <SectionHeading
          eyebrow="Discover the Future of AI"
          title="Valtara | AI Suites"
        />
      </Container>
      <div className="group mt-16" aria-label="Valtara AI product suites">
        <div className="flex w-max animate-marquee gap-6 pr-6 group-hover:[animation-play-state:paused] motion-reduce:animate-none">
          {[...productSuites, ...productSuites].map((suite, i) => (
            <SuiteCard key={`${suite.name}-${i}`} suite={suite} />
          ))}
        </div>
      </div>
      <Container>
        <div className="mt-16 flex justify-center">
          <Button
            href="mailto:info@valtara.ai?subject=Request%20for%20Demo"
            variant="primary"
          >
            Request Demo
          </Button>
        </div>
      </Container>
    </section>
  )
}