import { Container } from '../components/Container'
import { SectionHeading } from '../components/SectionHeading'

// The three client quotes, consolidated (2026-11-22) from three separate
// full-width bands into one section. Wording and attributions are verbatim
// from the previous EnablementTestimonial, WhyWeDiffer, and Testimonial
// sections. Permissions for all three are still being confirmed (see
// audit/claims-register.md); edit or remove here, in one place.
const quotes = [
  {
    label: 'AI Enablement',
    quote:
      'We knew we needed AI — we just didn’t know where to start. Valtara got our team enabled and gave us a second brain for the firm: client follow-ups, documents, and daily processes now move on their own. Work that used to eat a full day takes an hour, and that momentum has changed how the whole team operates.',
    name: 'Christy Ike',
    org: 'Chrazen Financials',
  },
  {
    label: 'Agents & Integration',
    quote:
      'Their Think · Build · Ship process is real — clear scope, fast iterations, and agents that plug straight into the platforms we already run. We came to Valtara with a workflow problem and walked away with a product our sales team actually uses every day.',
    name: 'Ernesto Mateo',
    org: 'VP Sales, Sorelle',
  },
  {
    label: 'Automation',
    quote:
      'Valtara built exactly what we needed — an automation layer that handles the repetitive requests so my team can stay focused on customers. They scoped it, shipped it, and it just works.',
    name: 'James Lockwood',
    org: 'EasyRent Autos',
  },
]

export function Testimonials() {
  return (
    <section id="testimonials" className="bg-white py-28 md:py-32">
      <Container>
        <SectionHeading eyebrow="Client Words" title="In Their Words" />
        <ul className="mt-14 grid gap-6 lg:grid-cols-3">
          {quotes.map((q) => (
            <li key={q.name}>
              <figure className="flex h-full flex-col rounded-2xl border border-black/10 bg-surface p-7 md:p-8">
                <span className="text-brand-blue text-xs tracking-wide uppercase">
                  {q.label}
                </span>
                <blockquote className="font-heading mt-5 flex-1 text-lg leading-relaxed">
                  “{q.quote}”
                </blockquote>
                <figcaption className="mt-6 border-t border-black/10 pt-4 text-sm">
                  <span className="text-black/80">{q.name}</span>
                  <span className="text-black/50"> · {q.org}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
