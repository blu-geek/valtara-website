import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Container } from '../components/Container'
import { BrowserFrame } from '../components/BrowserFrame'
import { LandingThemeToggle } from '../components/LandingThemeToggle'
import { useMeta } from '../hooks/useMeta'
import { prototypeLandings } from '../data/prototypeLandings'

const landing = prototypeLandings.find((l) => l.slug === 'pm')!

const board: { title: string; chips: string[]; flagged?: boolean }[] = [
  { title: 'To Do', chips: ['Client onboarding', 'Design review', 'Budget draft'] },
  { title: 'In Progress', chips: ['API integration', 'QA pass', 'Copy edits', 'Asset export'], flagged: true },
  { title: 'Done', chips: ['Kickoff deck', 'Contract signed'] },
]

// PM Suite's visual identity: structured and sequential, echoing an actual
// kanban board and a bottleneck flag — sharper corners, a faint grid
// backdrop, and a numbered feature list (vs. Insights' bento grid and
// Hospitality's room tiles), in blue.
export function PmLandingPage() {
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
      <section
        className="relative py-24 md:py-28"
        style={{
          backgroundImage: isDark
            ? 'radial-gradient(circle, rgba(255,255,255,0.06) 1px, transparent 1px)'
            : 'radial-gradient(circle, rgba(0,0,0,0.06) 1px, transparent 1px)',
          backgroundSize: '22px 22px',
        }}
      >
        <Container>
          <div className="flex items-start justify-between gap-6">
            <p className="text-brand-blue text-sm tracking-wide uppercase">{landing.eyebrow}</p>
            <LandingThemeToggle theme={theme} onToggle={() => setTheme(isDark ? 'light' : 'dark')} />
          </div>

          <div className="mx-auto mt-14 max-w-2xl text-center">
            <h1 className="font-heading text-4xl leading-tight sm:text-5xl">{landing.tagline}</h1>
            <p className={`mt-5 leading-relaxed ${mutedText}`}>{landing.description}</p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                to={landing.demoHref}
                className="bg-brand-blue inline-flex items-center justify-center rounded-lg px-5 py-2.5 text-base text-white shadow-[0_0_18px_-4px_rgba(56,152,236,0.6)] transition-all hover:shadow-[0_0_28px_-4px_rgba(56,152,236,0.8)]"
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

          {/* Mini kanban mockup — echoes the prototype's own board + bottleneck banner */}
          <div className="mt-16">
            <div
              className={`mx-auto mb-3 w-fit rounded-lg border px-3 py-1.5 text-xs ${
                isDark ? 'border-[#ff5f57]/40 bg-[#ff5f57]/10 text-[#ff8f89]' : 'border-[#ff5f57]/40 bg-[#ff5f57]/10 text-[#c23b34]'
              }`}
            >
              ⚠ In Progress is overloaded — 4 tasks, healthy threshold is 3
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {board.map((col) => (
                <div
                  key={col.title}
                  className={`rounded-lg border p-4 ${cardBorder} ${
                    col.flagged
                      ? isDark
                        ? 'bg-[#ff5f57]/[0.06] ring-1 ring-[#ff5f57]/40'
                        : 'bg-[#ff5f57]/[0.04] ring-1 ring-[#ff5f57]/40'
                      : isDark
                        ? 'bg-white/5'
                        : 'bg-surface'
                  }`}
                >
                  <p className={`text-xs font-medium tracking-wide uppercase ${mutedText}`}>
                    {col.title} · {col.chips.length}
                  </p>
                  <div className="mt-3 space-y-2">
                    {col.chips.map((chip) => (
                      <div
                        key={chip}
                        className={`rounded-lg border px-3 py-2 text-xs ${cardBorder} ${
                          isDark ? 'bg-black/40' : 'bg-white'
                        }`}
                      >
                        {chip}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12">
            <BrowserFrame
              image={`/images/products/${landing.slug}-preview.webp`}
              imageAlt={`${landing.name} dashboard preview`}
              label={`valtara.ai${landing.demoHref}`}
              glow="blue"
            />
          </div>
        </Container>
      </section>

      {/* Numbered, sequential feature list */}
      <section className="py-20">
        <Container>
          <h2 className="font-heading text-3xl">How the board works</h2>
          <div className={`relative mt-10 max-w-2xl border-l pl-8 ${cardBorder}`}>
            {landing.features.map((feature, i) => (
              <div key={feature.title} className="relative pb-10 last:pb-0">
                <span
                  className={`bg-brand-blue absolute top-0 -left-[41px] flex h-8 w-8 items-center justify-center rounded-full text-xs text-white`}
                >
                  {i + 1}
                </span>
                <p className="font-heading text-lg">{feature.title}</p>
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
                className={`rounded-lg border px-4 py-1.5 text-sm ${
                  isDark ? 'border-brand-blue/30 text-white/70' : 'border-brand-blue/30 text-black/70'
                }`}
              >
                {industry}
              </span>
            ))}
          </div>
          <div className="mt-12">
            <Link
              to={landing.demoHref}
              className="bg-brand-blue inline-flex items-center justify-center rounded-lg px-5 py-2.5 text-base text-white shadow-[0_0_18px_-4px_rgba(56,152,236,0.6)] transition-all hover:shadow-[0_0_28px_-4px_rgba(56,152,236,0.8)]"
            >
              Launch Interactive Demo →
            </Link>
          </div>
          <p className={`mt-6 text-xs ${mutedText}`}>
            Interactive prototype with demo data — not a live product.
          </p>
          <p className={`mt-2 text-xs ${mutedText}`}>
            Built the CPMAI way: the bottleneck detection you see here started
            as a business-understanding question — "where does work actually
            stall?" — before it became a model.
          </p>
        </Container>
      </section>
    </div>
  )
}
