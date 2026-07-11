import { Container } from '../components/Container'
import { Button } from '../components/Button'

const bullets = [
  'Craft smart solutions effortlessly.',
  'Integrate seamlessly with leading platforms.',
  'Boost efficiency with ease.',
]

export function CtaBlock() {
  return (
    <section className="bg-black py-32 text-white">
      <Container>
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
            <div className="mt-10">
              <Button
                href="https://www.calendly.com/f_o/30min"
                target="_blank"
                rel="noreferrer"
                variant="primary"
              >
                Book Call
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
