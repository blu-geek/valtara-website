import { Container } from '../components/Container'

// Dark "statement" treatment (same family as WhyWeDiffer's), placed right
// after Services rather than clustered with the other testimonials —
// staggering real quotes across the page instead of stacking them into one
// conventional "testimonials section." Distinct glow placement/color from
// WhyWeDiffer so the two dark sections don't read as copies of each other.
export function EnablementTestimonial() {
  return (
    <section className="relative overflow-hidden bg-black py-32 text-white">
      <div
        aria-hidden="true"
        className="bg-brand-blue/15 pointer-events-none absolute top-0 right-1/4 h-72 w-72 -translate-y-1/2 rounded-full blur-3xl"
      />
      <Container className="relative max-w-4xl text-center">
        <p className="text-accent-lime text-sm tracking-wide uppercase">
          AI Enablement
        </p>
        <blockquote className="font-heading mt-8 text-2xl leading-relaxed sm:text-3xl">
          “We knew we needed AI — we just didn't know where to start. Valtara
          got our team enabled and gave us a second brain for the firm:
          client follow-ups, documents, and daily processes now move on
          their own. Work that used to eat a full day takes an hour, and
          that momentum has changed how the whole team operates.”
        </blockquote>
        <p className="mt-8 text-white/60">Christy Ike · Chrazen Financials</p>
      </Container>
    </section>
  )
}
