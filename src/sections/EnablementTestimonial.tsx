import { Container } from '../components/Container'

export function EnablementTestimonial() {
  return (
    <section className="bg-surface py-32">
      <Container className="max-w-4xl text-center">
        <p className="text-brand-blue text-sm tracking-wide uppercase">
          AI Enablement
        </p>
        <blockquote className="font-heading mt-8 text-2xl leading-relaxed sm:text-3xl">
          “We knew we needed AI — we just didn't know where to start. Valtara
          got our team enabled and gave us a second brain for the firm:
          client follow-ups, documents, and daily processes now move on
          their own. Work that used to eat a full day takes an hour, and
          that momentum has changed how the whole team operates.”
        </blockquote>
        <p className="mt-8 text-black/60">Christy Ike · Chrazen Financials</p>
      </Container>
    </section>
  )
}