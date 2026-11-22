import { Container } from '../components/Container'
import { SectionHeading } from '../components/SectionHeading'
import { Accordion } from '../components/Accordion'

// The three client quotes as a stacked accordion: each header names the
// work and the client, and the open panel carries the full quote. Wording
// and attributions are verbatim from the earlier EnablementTestimonial,
// WhyWeDiffer, and Testimonial sections. Permissions for all three are still
// being confirmed (see audit/claims-register.md); edit or remove here, in
// one place.
const quotes = [
  {
    id: 'testimonial-chrazen',
    label: 'AI Enablement',
    quote:
      'We knew we needed AI — we just didn’t know where to start. Valtara got our team enabled and gave us a second brain for the firm: client follow-ups, documents, and daily processes now move on their own. Work that used to eat a full day takes an hour, and that momentum has changed how the whole team operates.',
    name: 'Christy Ike',
    org: 'Chrazen Financials',
  },
  {
    id: 'testimonial-sorelle',
    label: 'Agents & Integration',
    quote:
      'Their Think · Build · Ship process is real — clear scope, fast iterations, and agents that plug straight into the platforms we already run. We came to Valtara with a workflow problem and walked away with a product our sales team actually uses every day.',
    name: 'Ernesto Mateo',
    org: 'VP Sales, Sorelle',
  },
  {
    id: 'testimonial-easyrent',
    label: 'Automation',
    quote:
      'Valtara built exactly what we needed — an automation layer that handles the repetitive requests so my team can stay focused on customers. They scoped it, shipped it, and it just works.',
    name: 'James Lockwood',
    org: 'EasyRent Autos',
  },
]

export function Testimonials() {
  const items = quotes.map((q) => ({
    id: q.id,
    title: q.label,
    subtitle: `${q.name} · ${q.org}`,
    // Attribution lives in the header (subtitle) directly above the quote.
    content: (
      <blockquote className="font-heading max-w-3xl text-xl leading-relaxed sm:text-2xl">
        “{q.quote}”
      </blockquote>
    ),
  }))

  return (
    <section id="testimonials" className="bg-white py-28 md:py-32">
      <Container>
        <SectionHeading eyebrow="Client Words" title="In Their Words" />
        <Accordion items={items} className="mx-auto mt-14 max-w-5xl" />
      </Container>
    </section>
  )
}
