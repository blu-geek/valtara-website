import { Link } from 'react-router-dom'
import { Container } from '../components/Container'
import { SectionHeading } from '../components/SectionHeading'
import { buttonClasses } from '../components/buttonClasses'
import { SuiteCard } from '../components/SuiteCard'
import { featuredSuites } from '../data/productSuites'

const cardShellClasses = 'w-[340px] shrink-0 sm:w-[380px]'

// Animated marquee carousel: the card strip is rendered twice and slides
// left by 50% on a loop, so the second copy replaces the first seamlessly.
// Pauses on hover so cards stay readable and clickable. Uses a *named*
// group (group/marquee) so its hover state doesn't cross-trigger the
// individual GlowCard's own (unnamed) per-card hover glow — nesting two
// unnamed .group scopes would glow every card at once instead of just the
// one under the cursor.
export function ProductSuites() {
  return (
    <section id="ai-suites" className="bg-surface overflow-hidden py-32">
      <Container>
        <SectionHeading
          eyebrow="Capability Demos"
          title="More We Can Build"
          description="A sample of the functional prototypes and reference builds Valtara can stand up for your business — see the full collection on the demos page."
        />
      </Container>
      <div className="group/marquee mt-16" aria-label="Valtara AI product suites">
        {/* 48s (not the token's 80s): the strip is 6 cards now, not 10 — same px/s speed. */}
        <div className="animate-marquee flex w-max gap-6 pr-6 [animation-duration:48s] group-hover/marquee:[animation-play-state:paused] motion-reduce:animate-none">
          {[...featuredSuites(), ...featuredSuites()].map((suite, i) => (
            <SuiteCard
              key={`${suite.name}-${i}`}
              suite={suite}
              className={cardShellClasses}
            />
          ))}
        </div>
      </div>
      <Container>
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
