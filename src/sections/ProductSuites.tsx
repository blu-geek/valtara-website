import { Link } from 'react-router-dom'
import { Container } from '../components/Container'
import { SectionHeading } from '../components/SectionHeading'
import { buttonClasses } from '../components/buttonClasses'
import { SuiteCard } from '../components/SuiteCard'
import { featuredSuites } from '../data/productSuites'

// Homepage sample of the capability demos, reframed as AI agents and
// automations. Was a looping marquee of 6 cards (rendered twice, so every
// card existed twice in the DOM and tab order); with 3 cards a static grid
// reads better and has no duplicate nodes. Full list lives at /demos.
export function ProductSuites() {
  return (
    <section id="ai-suites" className="bg-surface overflow-hidden py-32">
      <Container>
        <SectionHeading
          eyebrow="AI Agents & Automations"
          title="Agents We've Built"
          description="Working demos of the AI agents and automations Valtara builds for clients. Try one live, or see the full collection on the demos page."
        />
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {featuredSuites().map((suite) => (
            <SuiteCard
              key={suite.name}
              suite={suite}
              description={suite.summary}
            />
          ))}
        </div>
        <div className="mt-16 flex flex-wrap justify-center gap-4">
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
