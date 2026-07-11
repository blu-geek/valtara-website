import { Container } from '../components/Container'

export function WhyWeDiffer() {
  return (
    <section className="bg-black py-32 text-white">
      <Container className="max-w-4xl text-center">
        <p className="text-sm uppercase tracking-wide text-brand-blue">
          Why We Differ
        </p>
        <blockquote className="mt-8 font-heading text-2xl leading-relaxed sm:text-3xl">
          “At Valtara | AI, innovation intersects with AI. Our agents are
          designed to seamlessly integrate with major platforms, providing you
          with cutting-edge solutions for your firm's needs. Explore our
          offerings and discover how we can transform your operations with
          intelligent automation.”
        </blockquote>
        <p className="mt-8 text-white/60">Karyn Buggs | CFO</p>
      </Container>
    </section>
  )
}