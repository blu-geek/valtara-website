import { Container } from '../components/Container'
import { SectionHeading } from '../components/SectionHeading'
import { Button } from '../components/Button'
import { SuiteCard } from '../components/SuiteCard'
import { productSuites } from '../data/productSuites'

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
          description="Functional prototypes and reference builds showing what Valtara can stand up for your business — built and shipped on request."
        />
      </Container>
      <div className="group/marquee mt-16" aria-label="Valtara AI product suites">
        <div className="animate-marquee flex w-max gap-6 pr-6 group-hover/marquee:[animation-play-state:paused] motion-reduce:animate-none">
          {[...productSuites, ...productSuites].map((suite, i) => (
            <SuiteCard
              key={`${suite.name}-${i}`}
              suite={suite}
              className={cardShellClasses}
            />
          ))}
        </div>
      </div>
      <Container>
        <div className="mt-16 flex justify-center">
          <Button
            href="https://faq.valtara.ai/contact"
            target="_blank"
            rel="noreferrer"
            variant="primary"
          >
            Request a Build
          </Button>
        </div>
      </Container>
    </section>
  )
}
