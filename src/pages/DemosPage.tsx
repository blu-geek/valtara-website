import { Link } from 'react-router-dom'
import { Container } from '../components/Container'
import { Button } from '../components/Button'
import { buttonClasses } from '../components/buttonClasses'
import { useMeta } from '../hooks/useMeta'
import { productSuites } from '../data/productSuites'
import type { ProductSuite } from '../data/productSuites'

// Full capability-demo collection — the homepage marquee shows a sample and
// points here. One demo per row: snapshot left, description + the industries
// it serves right. The 3 in-app prototypes have their own landing page
// (suite.href) plus a direct launch into the live /suites route
// (suite.demoHref); the rest just open their live demo sites via suite.href.
function DemoRow({ suite }: { suite: ProductSuite }) {
  const isInteractive = !!suite.demoHref

  return (
    <div className="grid items-center gap-8 md:grid-cols-2 lg:gap-14">
      <Link
        to={isInteractive ? suite.href : '#'}
        aria-hidden={!isInteractive}
        tabIndex={isInteractive ? undefined : -1}
        className={`from-accent-purple/60 via-brand-blue/40 to-accent-purple/60 rounded-2xl bg-gradient-to-br p-px shadow-[0_0_28px_-10px_rgba(56,152,236,0.4),0_0_22px_-12px_rgba(124,77,255,0.35)] ${isInteractive ? '' : 'pointer-events-none'}`}
      >
        <img
          src={suite.image}
          alt={suite.imageAlt}
          loading="lazy"
          className="aspect-[16/10] w-full rounded-[15px] object-cover object-top"
        />
      </Link>
      <div className="flex flex-col items-start">
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="text-2xl leading-snug uppercase">{suite.name}</h2>
          {isInteractive && (
            <span className="bg-accent-lime/30 rounded-full px-2.5 py-1 text-xs text-black/70">
              Live Interactive
            </span>
          )}
          {suite.unavailable && (
            <span className="border-border rounded-full border bg-white px-2.5 py-1 text-xs text-black/60">
              Demo temporarily offline
            </span>
          )}
        </div>
        <p className="mt-4 leading-relaxed text-black/70">{suite.description}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {suite.industries.map((industry) => (
            <span
              key={industry}
              className="border-border rounded-full border bg-white px-3 py-1 text-xs text-black/60"
            >
              {industry}
            </span>
          ))}
        </div>
        {isInteractive ? (
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link to={suite.demoHref!} className={buttonClasses('primary')}>
              Launch Interactive Demo
            </Link>
            <Link
              to={suite.href}
              className="text-brand-blue text-sm transition-colors hover:text-accent-purple"
            >
              Product page →
            </Link>
          </div>
        ) : suite.unavailable ? (
          <p className="mt-8 text-sm text-black/60">
            The live demo is down for maintenance.{' '}
            <a
              href="https://faq.valtara.ai/contact"
              target="_blank"
              rel="noreferrer"
              className="text-brand-blue transition-colors hover:text-accent-purple"
            >
              Ask us for a walkthrough →
            </a>
          </p>
        ) : (
          <Button
            href={suite.href}
            target="_blank"
            rel="noreferrer"
            variant="primary"
            className="mt-8"
          >
            Visit Demo
          </Button>
        )}
      </div>
    </div>
  )
}

export function DemosPage() {
  useMeta({
    title: 'Capability Demos | Valtara AI',
    description:
      'Explore the full collection of Valtara AI capability demos — functional prototypes and reference builds across legal, hospitality, property management, fleet, document intelligence, and more.',
    canonicalPath: '/demos',
    image: '/images/og/demos.jpg',
  })

  return (
    <>
      <section className="relative overflow-hidden bg-black py-28 text-white">
        <div
          aria-hidden="true"
          className="bg-accent-purple/20 pointer-events-none absolute top-0 left-1/3 h-96 w-96 -translate-y-1/2 rounded-full blur-3xl"
        />
        <Container className="relative text-center">
          <span className="font-body text-brand-blue text-sm tracking-wide uppercase">
            Capability Demos
          </span>
          <h1 className="mt-4 text-[45.28px] leading-[47.09px]">
            Everything We Can Build
          </h1>
          <p className="mx-auto mt-6 max-w-2xl leading-relaxed text-white/70">
            Functional prototypes and reference builds — each one a working
            demonstration of a platform Valtara can stand up for your business,
            built and shipped on request. Three run live right inside this site.
          </p>
        </Container>
      </section>

      <section className="bg-surface py-24">
        <Container>
          <div className="flex flex-col gap-24">
            {productSuites.map((suite) => (
              <DemoRow key={suite.name} suite={suite} />
            ))}
          </div>
          <div className="mt-24 flex flex-col items-center gap-4 text-center">
            <h2 className="text-3xl">Don't see your use case?</h2>
            <p className="max-w-xl text-black/70">
              These are reference builds, not the limits. Tell us what your
              business needs and we'll scope it.
            </p>
            <Button
              href="https://faq.valtara.ai/contact"
              target="_blank"
              rel="noreferrer"
              variant="primary"
              className="mt-4"
            >
              Request a Build
            </Button>
          </div>
        </Container>
      </section>
    </>
  )
}
