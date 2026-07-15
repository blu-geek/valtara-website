import { Link } from 'react-router-dom'
import { Container } from '../components/Container'
import { SectionHeading } from '../components/SectionHeading'
import { Button } from '../components/Button'
import { glowShellClasses, glowInnerClasses } from '../components/GlowCard'
import { productSuites } from '../data/productSuites'
import type { ProductSuite } from '../data/productSuites'

const cardShellClasses = `${glowShellClasses} w-[340px] shrink-0 sm:w-[380px]`

function SuiteCardBody({ suite }: { suite: ProductSuite }) {
  return (
    <div className={glowInnerClasses}>
      <img
        src={suite.image}
        alt={suite.imageAlt}
        loading="lazy"
        className="border-border h-44 w-full border-b object-cover object-top"
      />
      <div className="flex flex-1 flex-col p-8">
        <h3 className="text-xl leading-snug uppercase">{suite.name}</h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-black/70">
          {suite.description}
        </p>
        <span className="text-brand-blue mt-6 text-sm">Learn more →</span>
      </div>
    </div>
  )
}

function SuiteCard({ suite }: { suite: ProductSuite }) {
  if (suite.href.startsWith('/')) {
    return (
      <Link to={suite.href} className={cardShellClasses}>
        <SuiteCardBody suite={suite} />
      </Link>
    )
  }

  return (
    <a
      href={suite.href}
      {...(suite.href.startsWith('http')
        ? { target: '_blank', rel: 'noreferrer' }
        : {})}
      className={cardShellClasses}
    >
      <SuiteCardBody suite={suite} />
    </a>
  )
}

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
            <SuiteCard key={`${suite.name}-${i}`} suite={suite} />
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
