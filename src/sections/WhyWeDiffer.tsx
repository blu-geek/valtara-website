import { Container } from '../components/Container'

export function WhyWeDiffer() {
  return (
    <section className="relative overflow-hidden bg-black py-32 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-purple/15 blur-3xl"
      />
      <Container className="relative max-w-4xl text-center">
        <p className="text-brand-blue text-sm tracking-wide uppercase">
          Why We Differ
        </p>
        <blockquote className="font-heading mt-8 text-2xl leading-relaxed sm:text-3xl">
          “At Valtara | AI, innovation intersects with AI. Our agents are
          designed to seamlessly integrate with major platforms, providing you
          with cutting-edge solutions for your firm's needs. Explore our
          offerings and discover how we can transform your operations with
          intelligent automation.”
        </blockquote>
        <div className="mt-8 flex items-center justify-center gap-3">
          <img
            src="/images/people/karyn-buggs.webp"
            alt="Karyn Buggs"
            loading="lazy"
            className="h-12 w-12 rounded-full object-cover"
          />
          <p className="text-white/60">Karyn Buggs | CFO</p>
        </div>
      </Container>
    </section>
  )
}
