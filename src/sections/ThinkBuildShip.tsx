import { Container } from '../components/Container'
import { SectionHeading } from '../components/SectionHeading'

// Replaces the audited Blog Teaser section (16 placeholder-author cards) —
// the blog lives at blog.valtara.ai and stays linked from nav and footer.
// Copy built from Valtara's operating philosophy (Think | Build | Ship),
// which packages the six CPMAI phases into three plain-language steps —
// the phase chips under each step make that mapping explicit.
const steps = [
  {
    number: '01',
    title: 'Think',
    body: 'We start where CPMAI starts: what business outcome are we chasing, and does your data actually support it? Use case, constraints, and compliance mapped before a single line of code.',
    phases: ['Business Understanding', 'Data Understanding'],
  },
  {
    number: '02',
    title: 'Build',
    body: 'Data prepared, models built — lean, agile, with humans in the loop at every checkpoint. Enterprise-grade quality at startup speed, shaped around your workflow, not a template.',
    phases: ['Data Preparation', 'Model Building'],
  },
  {
    number: '03',
    title: 'Ship',
    body: 'Nothing ships on a hunch: every model is evaluated against the business goal it was built for, then operationalized — deployed, monitored, and iterated toward scale.',
    phases: ['Model Evaluation', 'Model Operationalization'],
  },
]

export function ThinkBuildShip() {
  return (
    <section className="bg-white py-32">
      <Container>
        <SectionHeading
          eyebrow="How We Work"
          title="Think | Build | Ship"
          description="Three steps on the surface — six CPMAI phases underneath. Every build moves through the full lifecycle, from business understanding to model operationalization."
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
              <div className="mt-5 flex flex-wrap gap-2">
                {step.phases.map((phase) => (
                  <span
                    key={phase}
                    className="bg-brand-blue/10 text-brand-blue rounded-full px-2.5 py-1 text-xs"
                  >
                    {phase}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
