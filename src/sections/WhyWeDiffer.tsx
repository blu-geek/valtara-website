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
          “Their Think · Build · Ship process is real — clear scope, fast
          iterations, and agents that plug straight into the platforms we
          already run. We came to Valtara with a workflow problem and walked
          away with a product our sales team actually uses every day.”
        </blockquote>
        <div className="mt-8 flex items-center justify-center gap-3">
          <p className="text-white/60">Ernesto Mateo | VP Sales, Sorelle</p>
        </div>
      </Container>
    </section>
  )
}
