import { Container } from '../components/Container'
import { SectionHeading } from '../components/SectionHeading'

// Replaces the audited Blog Teaser section (16 placeholder-author cards) —
// the blog lives at blog.valtara.ai and stays linked from nav and footer.
// Copy built from Valtara's operating philosophy (Think | Build | Ship).
const steps = [
  {
    number: '01',
    title: 'Think',
    body: 'We map your use case, constraints, and compliance needs before a single line of code. Explainability and precision are designed in from the start — not bolted on.',
  },
  {
    number: '02',
    title: 'Build',
    body: 'Lean, agile builds with humans in the loop at every checkpoint. Enterprise-grade quality at startup speed, shaped around your workflow — not a template.',
  },
  {
    number: '03',
    title: 'Ship',
    body: 'Working software in weeks, not months. Deployed, monitored, and iterated toward scale — with results you can see and measure.',
  },
]

export function ThinkBuildShip() {
  return (
    <section className="bg-white py-32">
      <Container>
        <SectionHeading
          eyebrow="How We Work"
          title="Think | Build | Ship"
          description="From brief to build — faster than you think possible."
        />
        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {steps.map((step) => (
            <div
              key={step.number}
              className="border-border relative rounded-2xl border p-8 transition-shadow hover:shadow-lg"
            >
              <span className="font-heading text-brand-blue/20 text-6xl">
                {step.number}
              </span>
              <h3 className="mt-4 text-2xl">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-black/70">
                {step.body}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
