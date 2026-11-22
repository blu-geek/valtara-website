import { Link } from 'react-router-dom'
import { Container } from '../components/Container'
import { SectionHeading } from '../components/SectionHeading'
import { buttonClasses } from '../components/buttonClasses'
import { BrowserFrame } from '../components/BrowserFrame'
import { Accordion } from '../components/Accordion'
import { featuredSuites } from '../data/productSuites'
import type { ProductSuite } from '../data/productSuites'

// Homepage sample of the capability demos, framed as AI agents and
// automations, as a stacked accordion: one agent open at a time, with its
// screenshot, pitch, and a link to try it. The full list lives at /demos.

const slug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-')

function TryLink({ suite }: { suite: ProductSuite }) {
  const label = `Try ${suite.name} →`
  const className = buttonClasses('primary', 'mt-6')
  if (suite.href.startsWith('/')) {
    return (
      <Link to={suite.href} className={className}>
        {label}
      </Link>
    )
  }
  return (
    <a href={suite.href} target="_blank" rel="noreferrer" className={className}>
      {label}
    </a>
  )
}

export function ProductSuites() {
  const items = featuredSuites().map((suite) => ({
    id: `agent-${slug(suite.name)}`,
    title: suite.name,
    subtitle: suite.industries.join(' · '),
    content: (
      <div className="grid items-center gap-6 md:grid-cols-[1fr_1.15fr] md:gap-10">
        <div className="order-2 flex flex-col items-start md:order-1">
          <p className="text-sm leading-relaxed text-black/70">
            {suite.summary ?? suite.description}
          </p>
          <TryLink suite={suite} />
        </div>
        <div className="order-1 md:order-2">
          <BrowserFrame
            image={suite.image}
            imageAlt={suite.imageAlt}
            label={suite.href.replace(/^https?:\/\//, '')}
          />
        </div>
      </div>
    ),
  }))

  return (
    <section id="ai-suites" className="bg-surface py-28 md:py-32">
      <Container>
        <SectionHeading
          eyebrow="AI Agents & Automations"
          title="Agents We've Built"
          description="Working demos of the AI agents and automations Valtara can build for you. Try one live, or see the full collection on the demos page."
        />
        <Accordion items={items} numbered className="mx-auto mt-14 max-w-5xl" />
        <div className="mt-12 flex flex-wrap justify-center gap-4">
          <Link to="/demos" className={buttonClasses('primary')}>
            View All Demos →
          </Link>
          <a
            href="https://faq.valtara.ai/contact"
            target="_blank"
            rel="noreferrer"
            className="font-body inline-flex items-center justify-center rounded-full border border-black/25 px-5 py-2.5 text-base font-normal text-black transition-colors hover:bg-black/5"
          >
            Request a Build
          </a>
        </div>
      </Container>
    </section>
  )
}
