import { Container } from '../components/Container'
import { Button } from '../components/Button'

const bullets = [
  'Craft smart solutions effortlessly.',
  'Integrate seamlessly with leading platforms.',
  'Boost efficiency with ease.',
]

export function CtaBlock() {
  return (
    <section className="relative overflow-hidden bg-black py-32 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -right-32 h-96 w-96 rounded-full bg-accent-purple/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-brand-blue/20 blur-3xl"
      />
      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-[45.28px] leading-[47.09px]">
              Unleash AI's Potential
            </h2>
            <ul className="mt-8 flex flex-col gap-2 text-white/70">
              {bullets.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button
                href="https://www.calendly.com/f_o/30min"
                target="_blank"
                rel="noreferrer"
                variant="primary"
              >
                Book a Demo
              </Button>
              <Button href="mailto:info@valtara.ai" variant="ghost">
                Contact Sales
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
