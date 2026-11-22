import { Container } from '../components/Container'
import { Button } from '../components/Button'
import { navCta } from '../data/nav'

// Closing section: the former "Bring Us the Problem" CTA band and the
// "Get in Touch" cards, merged (2026-11-22) so the page ends on one clear
// ask instead of two back-to-back. Keeps id="contact" for the nav, footer,
// and solution-page links.
const bullets = [
  'Bring the workflow or product idea you have in mind.',
  'We scope it against our Think · Build · Ship process.',
  'You leave with a clear next step: build, advise, or neither.',
]

const channels = [
  {
    label: 'Book a call',
    detail: 'Pick a time that works for you.',
    value: '30-minute intro call',
    href: navCta.href,
    external: true,
  },
  {
    label: 'Send an email',
    detail: 'Reach out anytime.',
    value: 'info@valtara.ai',
    href: 'mailto:info@valtara.ai',
    external: false,
  },
  {
    label: 'Give us a call',
    detail: 'Weekdays, 8am – 5pm.',
    value: '+1 (306) 9000 830',
    href: 'tel:+13069000830',
    external: false,
  },
]

export function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-black py-28 text-white md:py-32"
    >
      <div
        aria-hidden="true"
        className="bg-accent-purple/25 pointer-events-none absolute -top-32 -right-32 h-96 w-96 rounded-full blur-3xl"
      />
      <div
        aria-hidden="true"
        className="bg-brand-blue/20 pointer-events-none absolute -bottom-32 -left-32 h-96 w-96 rounded-full blur-3xl"
      />
      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="text-brand-blue text-sm tracking-wide uppercase">
              Get in Touch
            </p>
            <h2 className="mt-4 text-[40px] leading-[44px] sm:text-[45.28px] sm:leading-[47.09px]">
              Bring Us the Problem
            </h2>
            <ul className="mt-8 flex flex-col gap-2 text-white/70">
              {bullets.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
            <Button
              href={navCta.href}
              target="_blank"
              rel="noreferrer"
              variant="primary"
              className="mt-10"
            >
              {navCta.label}
            </Button>
          </div>

          <ul className="flex flex-col gap-3">
            {channels.map((c) => (
              <li key={c.label}>
                <a
                  href={c.href}
                  {...(c.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                  className="hover:border-brand-blue/60 flex items-center justify-between gap-4 rounded-2xl border border-white/15 bg-white/5 px-6 py-5 backdrop-blur-xl transition-colors"
                >
                  <span className="flex min-w-0 flex-col">
                    <span className="font-heading text-lg">{c.label}</span>
                    <span className="text-sm text-white/60">{c.detail}</span>
                  </span>
                  <span className="text-brand-blue shrink-0 text-right text-sm sm:text-base">
                    {c.value}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  )
}
