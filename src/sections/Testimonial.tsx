import { Container } from '../components/Container'

export function Testimonial() {
  return (
    <section id="testimonials" className="bg-white py-32">
      <Container className="max-w-4xl text-center">
        <blockquote className="font-heading text-2xl leading-relaxed sm:text-3xl">
          “Empowering businesses with AI-driven solutions that boost efficiency
          and innovation. Our clients rely on us to elevate their operations to
          new heights.”
        </blockquote>
        <p className="mt-8 text-black/60">
          Francis Ogbogu · Chief Agentic Architect
        </p>
      </Container>
    </section>
  )
}
