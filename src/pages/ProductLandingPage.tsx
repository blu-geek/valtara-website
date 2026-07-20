import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Container } from '../components/Container'
import { BrowserFrame } from '../components/BrowserFrame'
import { LandingThemeToggle } from '../components/LandingThemeToggle'
import { buttonClasses } from '../components/buttonClasses'
import { useMeta } from '../hooks/useMeta'
import { prototypeLandings } from '../data/prototypeLandings'
import type { PrototypeLanding } from '../data/prototypeLandings'
import { NotFoundPage } from './NotFoundPage'

// Marketing landing page for one of the 3 in-site interactive prototypes.
// Lives under MarketingLayout (so it gets Nav/Footer/cookie banner/chat
// widget for free, same as every other marketing page) — distinct from the
// prototype itself, which lives under PrototypeLayout at demoHref. Its own
// light/dark toggle is local page state, independent of the prototype's own
// toggle (different route, different mount — no shared state, consistent
// with every other prototype-isolation boundary on this site).
export function ProductLandingPage() {
  const { slug } = useParams()
  const landing = prototypeLandings.find((l) => l.slug === slug)

  if (!landing) return <NotFoundPage />
  return <LandingDetail key={landing.slug} landing={landing} />
}

function LandingDetail({ landing }: { landing: PrototypeLanding }) {
  const [theme, setTheme] = useState<'light' | 'dark'>('dark')
  const isDark = theme === 'dark'

  useMeta({
    title: `${landing.name} | Valtara AI`,
    description: landing.description,
    canonicalPath: `/products/${landing.slug}`,
    image: `/images/suites/${landing.slug}.webp`,
  })

  const cardClasses = isDark
    ? 'rounded-2xl border border-white/10 bg-white/5 p-6'
    : 'rounded-2xl border border-border bg-white p-6'
  const mutedText = isDark ? 'text-white/60' : 'text-black/60'

  return (
    <div className={isDark ? 'bg-black text-white' : 'bg-white text-black'}>
      <section className="py-24 md:py-28">
        <Container>
          <div className="flex flex-wrap items-start justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-brand-blue text-sm tracking-wide uppercase">
                {landing.eyebrow}
              </p>
              <h1 className="mt-4 text-[45.28px] leading-[47.09px]">
                {landing.name}
              </h1>
              <p className="mt-5 text-lg leading-relaxed">{landing.tagline}</p>
              <p className={`mt-4 leading-relaxed ${mutedText}`}>
                {landing.description}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to={landing.demoHref}
                  className={buttonClasses('primary')}
                >
                  Launch Interactive Demo →
                </Link>
                <Link
                  to="/demos"
                  className={`text-sm transition-colors ${isDark ? 'text-white/60 hover:text-white' : 'text-black/60 hover:text-black'}`}
                >
                  ← Back to all demos
                </Link>
              </div>
            </div>
            <LandingThemeToggle theme={theme} onToggle={() => setTheme(isDark ? 'light' : 'dark')} />
          </div>

          <div className="mt-16">
            <BrowserFrame
              image={`/images/products/${landing.slug}-preview.webp`}
              imageAlt={`${landing.name} dashboard preview`}
              label={`valtara.ai${landing.demoHref}`}
            />
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <h2 className="text-3xl">What's inside</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {landing.features.map((feature) => (
              <div key={feature.title} className={cardClasses}>
                <p className="font-heading text-lg">{feature.title}</p>
                <p className={`mt-2 text-sm leading-relaxed ${mutedText}`}>
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container className="text-center">
          <h2 className="text-3xl">Built for</h2>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {landing.industries.map((industry) => (
              <span
                key={industry}
                className={`rounded-full border px-4 py-1.5 text-sm ${
                  isDark
                    ? 'border-white/15 text-white/70'
                    : 'border-border text-black/70'
                }`}
              >
                {industry}
              </span>
            ))}
          </div>
          <div className="mt-12">
            <Link to={landing.demoHref} className={buttonClasses('primary')}>
              Launch Interactive Demo →
            </Link>
          </div>
          <p className={`mt-6 text-xs ${mutedText}`}>
            Interactive prototype with demo data — not a live product.
          </p>
        </Container>
      </section>
    </div>
  )
}
