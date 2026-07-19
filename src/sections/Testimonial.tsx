import { Container } from '../components/Container'

export function Testimonial() {
  return (
    <section id="testimonials" className="bg-white py-32">
      <Container className="max-w-4xl text-center">
        <blockquote className="font-heading text-2xl leading-relaxed sm:text-3xl">
          “Valtara built exactly what we needed — an automation layer that
          handles the repetitive requests so my team can stay focused on
          customers. They scoped it, shipped it, and it just works.”
        </blockquote>
        <p className="mt-8 text-black/60">James Lockwood · EasyRent Autos</p>
      </Container>
    </section>
  )
}
