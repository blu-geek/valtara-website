import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Container } from '../components/Container'
import { BrowserFrame } from '../components/BrowserFrame'
import { LandingThemeToggle } from '../components/LandingThemeToggle'
import { useMeta } from '../hooks/useMeta'
import { prototypeLandings } from '../data/prototypeLandings'

const landing = prototypeLandings.find((l) => l.slug === 'hospitality')!

// Same status colors as the real prototype's RoomTile, for a decorative
// room grid that actually looks like the product.
const rooms: ('available' | 'occupied' | 'cleaning')[] = [
  'occupied', 'available', 'available', 'cleaning',
  'available', 'occupied', 'occupied', 'available',
  'cleaning', 'available', 'occupied', 'available',
]

// Hospitality's visual identity: tactile and spatial — a decorative room
// grid (matching the prototype's real status colors) and a demand-dial
// strip echo its two core mechanics directly, in warm lime, with softer/more
// organic shapes than PM's sharp structure or Insights' data bento grid.
export function HospitalityLandingPage() {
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

  const roomClass = (status: (typeof rooms)[number]) => {
    if (status === 'occupied') return isDark ? 'border-brand-blue bg-brand-blue/20' : 'border-brand-blue bg-brand-blue/10'
    if (status === 'cleaning') return isDark ? 'border-accent-lime bg-accent-lime/10' : 'border-accent-lime bg-accent-lime/20'
    return isDark ? 'border-white/10 bg-white/5' : 'border-border bg-white'
  }

  return (
    <div className={isDark ? 'bg-black text-white' : 'bg-white text-black'}>
      {/* Hero */}
      <section className="relative overflow-hidden py-24 md:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 h-[480px] w-[480px] -translate-x-1/4 translate-y-1/4 rounded-full bg-accent-lime/20 blur-[120px]"
        />
        <Container className="relative">
          <div className="flex items-start justify-between gap-6">
            <p className="text-accent-lime text-sm tracking-wide uppercase">{landing.eyebrow}</p>
            <LandingThemeToggle theme={theme} onToggle={() => setTheme(isDark ? 'light' : 'dark')} />
          </div>

          <div className="mt-16 grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
            <div>
              <h1 className="font-heading text-4xl leading-tight sm:text-5xl">{landing.tagline}</h1>
              <p className={`mt-5 leading-relaxed ${mutedText}`}>{landing.description}</p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to={landing.demoHref}
                  className="bg-accent-lime inline-flex items-center justify-center rounded-full px-5 py-2.5 text-base font-medium text-black shadow-[0_0_18px_-4px_rgba(203,243,110,0.7)] transition-all hover:shadow-[0_0_28px_-4px_rgba(203,243,110,0.9)]"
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

              {/* Demand dial — echoes the prototype's own low/medium/high control */}
              <div className="mt-10 max-w-xs">
                <p className={`mb-2 text-xs tracking-wide uppercase ${mutedText}`}>Demand right now</p>
                <div className={`flex rounded-full border p-1 ${cardBorder}`}>
                  {['Low', 'Medium', 'High'].map((level) => (
                    <span
                      key={level}
                      className={`flex-1 rounded-full py-1.5 text-center text-xs ${
                        level === 'High'
                          ? 'bg-accent-lime text-black'
                          : mutedText
                      }`}
                    >
                      {level}
                    </span>
                  ))}
                </div>
                <p className={`mt-2 text-xs ${mutedText}`}>Rates up 35% across the property</p>
              </div>
            </div>

            {/* Decorative room grid — real RoomTile status colors */}
            <div className="grid grid-cols-4 gap-2.5">
              {rooms.map((status, i) => (
                <div
                  key={i}
                  className={`flex aspect-square items-center justify-center rounded-xl border text-[11px] ${mutedText} ${roomClass(status)}`}
                >
                  {100 + i}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16">
            <BrowserFrame
              image={`/images/products/${landing.slug}-preview.webp`}
              imageAlt={`${landing.name} dashboard preview`}
              label={`valtara.ai${landing.demoHref}`}
              glow="lime"
            />
          </div>
        </Container>
      </section>

      {/* Icon-badge feature grid — rounder, warmer than PM/Insights */}
      <section className="py-20">
        <Container>
          <h2 className="font-heading text-3xl">What's inside</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {landing.features.map((feature, i) => (
              <div
                key={feature.title}
                className={`rounded-3xl border p-6 transition-colors ${
                  isDark
                    ? 'border-white/10 bg-white/5 hover:border-accent-lime/40'
                    : 'border-border bg-white hover:border-accent-lime/50'
                }`}
              >
                <span className="bg-accent-lime/20 text-accent-lime flex h-10 w-10 items-center justify-center rounded-full text-sm">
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
                  isDark ? 'border-accent-lime/30 text-white/70' : 'border-accent-lime/40 text-black/70'
                }`}
              >
                {industry}
              </span>
            ))}
          </div>
          <div className="mt-12">
            <Link
              to={landing.demoHref}
              className="bg-accent-lime inline-flex items-center justify-center rounded-full px-5 py-2.5 text-base font-medium text-black shadow-[0_0_18px_-4px_rgba(203,243,110,0.7)] transition-all hover:shadow-[0_0_28px_-4px_rgba(203,243,110,0.9)]"
            >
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
