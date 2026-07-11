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
      <Container className="text-center">
        <h2 className="text-[45.28px] leading-[47.09px]">
          Unleash AI's Potential
        </h2>
        <ul className="mt-8 flex flex-col items-center gap-2 text-white/70">
          {bullets.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
        <div className="mt-10 flex justify-center">
          <Button
            href="https://www.calendly.com/f_o/30min"
            target="_blank"
            rel="noreferrer"
            variant="primary"
          >
            Book Call
          </Button>
        </div>
      </Container>
    </section>
  )
}