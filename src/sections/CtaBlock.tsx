import { navCta } from '../data/nav'
import { Container } from '../components/Container'
import { Button } from '../components/Button'

const bullets = [
  'Bring the workflow or product idea you have in mind.',
  'We scope it against our Think · Build · Ship process.',
  'You leave with a clear next step: build, advise, or neither.',
]

export function CtaBlock() {
  return (
    <section className="relative overflow-hidden bg-black py-32 text-white">
      <div
        aria-hidden="true"
        className="bg-accent-purple/25 pointer-events-none absolute -top-32 -right-32 h-96 w-96 rounded-full blur-3xl"
      />
      <div
        aria-hidden="true"
        className="bg-brand-blue/20 pointer-events-none absolute -bottom-32 -left-32 h-96 w-96 rounded-full blur-3xl"
      />
      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-[45.28px] leading-[47.09px]">
              Bring Us the Problem
            </h2>
            <ul className="mt-8 flex flex-col gap-2 text-white/70">
              {bullets.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button
                href={navCta.href}
                target="_blank"
                rel="noreferrer"
                variant="primary"
              >
                {navCta.label}
              </Button>
              <Button href="#contact" variant="ghost">
                Contact Us
              </Button>
            </div>
          </div>
          <img
            src="/images/cta/laptop-1.avif"
            alt="Laptop showing the Valtara AI platform"
            loading="lazy"
            className="hidden rounded-2xl object-cover lg:block"
          />
        </div>
      </Container>
    </section>
  )
}
