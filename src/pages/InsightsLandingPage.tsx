import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Container } from '../components/Container'
import { BrowserFrame } from '../components/BrowserFrame'
import { LandingThemeToggle } from '../components/LandingThemeToggle'
import { useMeta } from '../hooks/useMeta'
import { prototypeLandings } from '../data/prototypeLandings'

const landing = prototypeLandings.find((l) => l.slug === 'insights')!

// Insights' visual identity: a live-dashboard hero (floating stat cards,
// donut fragment, sparkline — all decorative, echoing the prototype's own
// KPI tiles/donut/heatmap) and a bento-style feature grid, in purple. Meant
// to feel data-forward and a little "alive," distinct from PM's structure
// and Hospitality's tactile room grid.
export function InsightsLandingPage() {
  const [theme, setTheme] = useState<'light' | 'dark'>('dark')
  const isDark = theme === 'dark'

  useMeta({
    title: `${landing.name} | Valtara AI`,
    description: landing.description,
    canonicalPath: `/products/${landing.slug}`,
    image: `/images/suites/${landing.slug}.webp`,
  })

  const mutedText = isDark ? 'text-white/60' : 'text-black/60'
  const cardBorder = isDark ? 'border-white/10' : 'border-border'

  return (
    <div className={isDark ? 'bg-black text-white' : 'bg-white text-black'}>
      {/* Hero */}
      <section className="relative overflow-hidden py-24 md:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 h-[560px] w-[560px] -translate-y-1/3 translate-x-1/4 rounded-full bg-accent-purple/25 blur-[120px]"
        />
        <Container className="relative">
          <div className="flex items-start justify-between gap-6">
            <p className="text-accent-purple text-sm tracking-wide uppercase">{landing.eyebrow}</p>
            <LandingThemeToggle theme={theme} onToggle={() => setTheme(isDark ? 'light' : 'dark')} />
          </div>

          <div className="mt-16 grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
            <div>
              <h1 className="font-heading text-4xl leading-tight sm:text-5xl">
                {landing.tagline}
              </h1>
              <p className={`mt-5 leading-relaxed ${mutedText}`}>{landing.description}</p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to={landing.demoHref}
                  className="from-accent-purple to-brand-blue inline-flex items-center justify-center rounded-full bg-gradient-to-r px-5 py-2.5 text-base text-white shadow-[0_0_18px_-4px_rgba(124,77,255,0.6)] transition-all hover:shadow-[0_0_28px_-4px_rgba(124,77,255,0.8)]"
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

            {/* Floating stat cluster — decorative, echoes the prototype's KPI tiles/donut/sparkline */}
            <div className="relative hidden h-[320px] sm:block">
              <div
                className={`absolute top-0 left-4 w-44 -rotate-3 rounded-2xl border p-4 shadow-2xl backdrop-blur-xl ${cardBorder} ${isDark ? 'bg-white/10' : 'bg-white'}`}
              >
                <p className={`text-xs ${mutedText}`}>Engagement Rate</p>
                <p className="font-heading mt-1 text-3xl">6.8%</p>
                <p className="mt-1 text-xs text-accent-lime">▲ 1.2% this week</p>
              </div>

              <div
                className={`absolute top-20 right-0 w-40 rotate-2 rounded-2xl border p-4 shadow-2xl backdrop-blur-xl ${cardBorder} ${isDark ? 'bg-white/10' : 'bg-white'}`}
              >
                <p className={`text-xs ${mutedText}`}>Platform Share</p>
                <div className="mt-3 flex items-center gap-3">
                  <div
                    className="h-14 w-14 shrink-0 rounded-full"
                    style={{
                      background:
                        'conic-gradient(#7c4dff 0% 42%, #3898ec 42% 71%, #cbf36e 71% 100%)',
                    }}
                  />
                  <div className="space-y-1 text-[11px]">
                    <p className="text-accent-purple">● IG 42%</p>
                    <p className="text-brand-blue">● X 29%</p>
                    <p className="text-accent-lime">● LI 29%</p>
                  </div>
                </div>
              </div>

              <div
                className={`absolute bottom-2 left-16 w-48 -rotate-1 rounded-2xl border p-4 shadow-2xl backdrop-blur-xl ${cardBorder} ${isDark ? 'bg-white/10' : 'bg-white'}`}
              >
                <p className={`text-xs ${mutedText}`}>Engagement Forecast</p>
                <svg viewBox="0 0 160 48" className="mt-2 h-10 w-full">
                  <polyline
                    points="0,40 20,32 40,34 60,22 80,26 100,14 120,18 140,6 160,10"
                    fill="none"
                    stroke="#7c4dff"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>
          </div>

          <div className="mt-16">
            <BrowserFrame
              image={`/images/products/${landing.slug}-preview.webp`}
              imageAlt={`${landing.name} dashboard preview`}
              label={`valtara.ai${landing.demoHref}`}
              glow="purple-blue"
            />
          </div>
        </Container>
      </section>

      {/* Bento feature grid */}
      <section className="py-20">
        <Container>
          <h2 className="font-heading text-3xl">Six ways to stop guessing</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {landing.features.map((feature, i) => (
              <div
                key={feature.title}
                className={`rounded-2xl border p-6 transition-colors ${
                  i === 0 ? 'sm:col-span-2' : ''
                } ${
                  isDark
                    ? 'border-white/10 bg-white/5 hover:border-accent-purple/40'
                    : 'border-border bg-white hover:border-accent-purple/50'
                }`}
              >
                <span className="bg-accent-purple/15 text-accent-purple inline-flex h-9 w-9 items-center justify-center rounded-full text-sm">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <p className="font-heading mt-4 text-lg">{feature.title}</p>
                <p className={`mt-2 text-sm leading-relaxed ${mutedText}`}>{feature.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Industries + closing CTA */}
      <section className="py-20">
        <Container className="text-center">
          <h2 className="font-heading text-3xl">Built for</h2>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {landing.industries.map((industry) => (
              <span
                key={industry}
                className={`rounded-full border px-4 py-1.5 text-sm ${
                  isDark ? 'border-accent-purple/30 text-white/70' : 'border-accent-purple/30 text-black/70'
                }`}
              >
                {industry}
              </span>
            ))}
          </div>
          <div className="mt-12">
            <Link
              to={landing.demoHref}
              className="from-accent-purple to-brand-blue inline-flex items-center justify-center rounded-full bg-gradient-to-r px-5 py-2.5 text-base text-white shadow-[0_0_18px_-4px_rgba(124,77,255,0.6)] transition-all hover:shadow-[0_0_28px_-4px_rgba(124,77,255,0.8)]"
            >
              Launch Interactive Demo →
            </Link>
          </div>
          <p className={`mt-6 text-xs ${mutedText}`}>
            Interactive prototype with demo data — not a live product.
          </p>
          <p className={`mt-2 text-xs ${mutedText}`}>
            Built the CPMAI way: data understanding and preparation first, so
            every metric on this dashboard traces back to a defined business
            question.
          </p>
        </Container>
      </section>
    </div>
  )
}
