import { Link } from 'react-router-dom'
import { Container } from '../components/Container'
import { Button } from '../components/Button'
import { useMeta } from '../hooks/useMeta'
import { enablementIntakeUrl } from '../data/entryOffers'
import { PRIVATE_AI_NAME, PRIVATE_AI_PATH } from '../data/privateAi'

// /sample-readiness-brief: what an AI Readiness Diagnostic hands back, shown
// for a FICTIONAL organization. Structure and rubric follow the readiness
// assessor spec in the assistant repo
// (projects/ai-enablement-practice/master-instructions/readiness-assessor.md):
// six dimensions scored 1–5, overall band from the average, perception gap
// at 1.5+, top three gaps mapped to service lines, pilot sequencing by
// Process + Data. Every number and quote here is illustrative — never
// replace them with real client data on this public page.

interface Dimension {
  name: string
  score: number
  evidence: string
}

const org = {
  name: 'Example Co.',
  profile: 'Fictional regional logistics firm · 180 staff · 3 business units',
  responses: '1 leadership response, 3 unit responses',
}

const dimensions: Dimension[] = [
  {
    name: 'Strategy and mandate',
    score: 3,
    evidence: '“We want faster dispatch. Budget is still being discussed.”',
  },
  {
    name: 'Data',
    score: 2,
    evidence: '“Each depot keeps its own spreadsheets for loads and billing.”',
  },
  {
    name: 'Technology',
    score: 3,
    evidence: '“One cloud, a few licensed tools, two small pilots.”',
  },
  {
    name: 'People and skills',
    score: 2,
    evidence: '“A handful of people use AI weekly. No training yet.”',
  },
  {
    name: 'Process readiness',
    score: 2,
    evidence: '“Dispatch is documented. Billing exceptions live in people’s heads.”',
  },
  {
    name: 'Governance and risk',
    score: 1,
    evidence: '“No AI policy. Staff use public chat tools on their own.”',
  },
]

const average =
  dimensions.reduce((sum, d) => sum + d.score, 0) / dimensions.length

function bandFor(avg: number) {
  if (avg < 2) return 'Exploring'
  if (avg < 3) return 'Emerging'
  if (avg < 4) return 'Operational'
  return 'Scaling'
}

const bands = ['Exploring', 'Emerging', 'Operational', 'Scaling']

const perceptionGap = {
  dimension: 'People and skills',
  leadership: 3.5,
  units: 1.8,
  note: 'Leadership believes AI use is widespread. Unit answers show it is limited to a few people, with no training. Close this gap before choosing tools.',
}

const units = [
  { name: 'Operations', data: 3, process: 3, pick: true },
  { name: 'Finance', data: 2, process: 2, pick: false },
  { name: 'Customer Service', data: 2, process: 1, pick: false },
]

const gaps = [
  {
    title: 'No AI policy while staff already use AI',
    dimension: 'Governance and risk · 1 / 5',
    why: 'Customer and shipment data may already be going into public tools. This is the risk to close first, and it is quick to close.',
    service: 'Frameworks',
  },
  {
    title: 'Operating data split across depot spreadsheets',
    dimension: 'Data · 2 / 5',
    why: 'Faster dispatch, the stated goal, needs one view of loads. Today no system holds it.',
    service: 'Audits',
  },
  {
    title: 'Low, untrained AI use outside a few people',
    dimension: 'People and skills · 2 / 5',
    why: 'Any pilot will stall if the team using it has not been shown how. Train the pilot team first, not everyone.',
    service: 'AI Adoption',
  },
]

const firstMoves = [
  'Approve a one-page AI use policy, with named human-review points, within two weeks.',
  'Audit dispatch and billing data: which sheets, which owners, what a single source would take.',
  'Run the 30-day pilot in Operations: AI summaries of dispatch exceptions, measured on time to resolve.',
]

// Optional module, added when a client asks about running AI on its own
// hardware (Valtara Private AI). Illustrative, like everything on this page.
const privateAiCheck = [
  {
    question: 'Must the data stay in house?',
    answer: 'Partly. Customer addresses and rates are covered by client contracts.',
    ready: true,
  },
  {
    question: 'Is there one clear, repeated task?',
    answer: 'Yes. Summarizing dispatch exceptions, the same task as the pilot.',
    ready: true,
  },
  {
    question: 'Is the data for that task in one place?',
    answer: 'No. It sits in depot spreadsheets (Data · 2 / 5).',
    ready: false,
  },
  {
    question: 'Is there hardware and IT capacity to run it?',
    answer: 'Not yet. One IT generalist, no servers suited to a model.',
    ready: false,
  },
]

function ScoreBar({ score }: { score: number }) {
  return (
    <div
      role="img"
      aria-label={`${score} out of 5`}
      className="flex gap-1"
    >
      {[1, 2, 3, 4, 5].map((n) => (
        <span
          key={n}
          className={`h-2.5 w-7 rounded-full sm:w-9 ${
            n <= score ? 'bg-brand-blue' : 'bg-black/10'
          }`}
        />
      ))}
    </div>
  )
}

export function SampleBriefPage() {
  useMeta({
    title: 'Sample AI Readiness Brief | Valtara AI',
    description:
      'An illustrative AI readiness brief for a fictional organization: six scored dimensions, the overall band, the top three gaps, and the first moves.',
    canonicalPath: '/sample-readiness-brief',
  })

  const band = bandFor(average)

  return (
    <>
      <section className="relative overflow-hidden bg-black py-28 text-white md:py-36">
        <div
          aria-hidden="true"
          className="bg-brand-blue/20 pointer-events-none absolute top-0 left-1/4 h-96 w-96 -translate-y-1/2 rounded-full blur-3xl"
        />
        <Container className="relative max-w-4xl">
          <p className="text-brand-blue text-sm tracking-wide uppercase">
            Sample · AI Readiness Diagnostic
          </p>
          <h1 className="mt-4 text-[45.28px] leading-[47.09px]">
            AI Readiness Brief
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-white/70">
            This is what the two-week diagnostic hands back: six scores, an
            overall band, the three gaps that matter most, and what to do
            first.
          </p>
          <p className="mt-8 rounded-xl border border-white/20 bg-white/5 px-5 py-4 text-sm leading-relaxed text-white/80">
            <strong className="text-white">Sample only.</strong> {org.name} is
            a fictional organization. Every score and quote on this page is
            illustrative, not client data.
          </p>
        </Container>
      </section>

      <section className="bg-white py-20">
        <Container className="max-w-5xl">
          <div className="flex flex-col gap-1 border-b border-black/10 pb-6">
            <p className="font-heading text-2xl">{org.name}</p>
            <p className="text-sm text-black/60">{org.profile}</p>
            <p className="text-sm text-black/60">Based on {org.responses}</p>
          </div>

          {/* Scorecard */}
          <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_280px]">
            <div>
              <h2 className="font-heading text-2xl">Scorecard</h2>
              <ul className="mt-6 flex flex-col divide-y divide-black/10">
                {dimensions.map((d) => (
                  <li
                    key={d.name}
                    className="flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
                  >
                    <div className="min-w-0">
                      <p className="font-heading text-lg">{d.name}</p>
                      <p className="text-sm text-black/60">{d.evidence}</p>
                    </div>
                    <div className="flex shrink-0 items-center gap-3">
                      <ScoreBar score={d.score} />
                      <span className="w-10 text-right text-sm text-black/70">
                        {d.score} / 5
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-black/40">
                Each dimension is scored 1 to 5 against a fixed rubric, using
                only the intake questions mapped to it.
              </p>
            </div>

            <aside className="bg-surface flex flex-col gap-4 self-start rounded-2xl p-6">
              <p className="text-sm text-black/60">Overall band</p>
              <p className="font-heading text-4xl">{band}</p>
              <p className="text-sm text-black/60">
                Average {average.toFixed(1)} of 5
              </p>
              <ol className="mt-2 flex gap-1" aria-label="Bands, lowest to highest">
                {bands.map((b) => (
                  <li
                    key={b}
                    aria-current={b === band ? 'true' : undefined}
                    className={`flex-1 rounded-full py-1 text-center text-[11px] ${
                      b === band
                        ? 'bg-brand-blue text-white'
                        : 'bg-black/5 text-black/50'
                    }`}
                  >
                    {b}
                  </li>
                ))}
              </ol>
            </aside>
          </div>
        </Container>
      </section>

      <section className="bg-surface py-20">
        <Container className="max-w-5xl">
          <h2 className="font-heading text-2xl">Top three gaps</h2>
          <p className="mt-2 text-sm text-black/60">
            Ranked by impact on the outcome leadership named, not by lowest
            score alone.
          </p>
          <ol className="mt-8 grid gap-6 lg:grid-cols-3">
            {gaps.map((g, i) => (
              <li key={g.title} className="flex flex-col rounded-2xl bg-white p-6">
                <span className="text-brand-blue text-sm">Gap {i + 1}</span>
                <p className="font-heading mt-2 text-xl">{g.title}</p>
                <p className="mt-1 text-xs text-black/50">{g.dimension}</p>
                <p className="mt-4 text-sm leading-relaxed text-black/70">{g.why}</p>
                <p className="mt-auto pt-6 text-xs text-black/50">
                  Service line:{' '}
                  <span className="bg-brand-blue/10 text-brand-blue rounded-full px-2.5 py-1">
                    {g.service}
                  </span>
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="bg-white py-20">
        <Container className="grid max-w-5xl gap-12 lg:grid-cols-2">
          <div>
            <h2 className="font-heading text-2xl">Perception gap</h2>
            <p className="mt-2 text-sm text-black/60">
              Leadership’s view against the average of the unit answers. A gap
              of 1.5 or more is reported.
            </p>
            <div className="mt-6 rounded-2xl border border-black/10 p-6">
              <p className="font-heading text-lg">{perceptionGap.dimension}</p>
              <dl className="mt-4 grid grid-cols-3 gap-4 text-center">
                <div>
                  <dt className="text-xs text-black/50">Leadership</dt>
                  <dd className="font-heading mt-1 text-2xl">{perceptionGap.leadership}</dd>
                </div>
                <div>
                  <dt className="text-xs text-black/50">Units</dt>
                  <dd className="font-heading mt-1 text-2xl">{perceptionGap.units}</dd>
                </div>
                <div>
                  <dt className="text-xs text-black/50">Gap</dt>
                  <dd className="font-heading text-brand-blue mt-1 text-2xl">
                    {(perceptionGap.leadership - perceptionGap.units).toFixed(1)}
                  </dd>
                </div>
              </dl>
              <p className="mt-4 text-sm leading-relaxed text-black/70">
                {perceptionGap.note}
              </p>
            </div>
          </div>

          <div>
            <h2 className="font-heading text-2xl">Where to pilot first</h2>
            <p className="mt-2 text-sm text-black/60">
              Units ranked by Process readiness plus Data.
            </p>
            <div className="mt-6 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="text-xs text-black/50">
                  <tr className="border-b border-black/10">
                    <th className="py-2 font-normal">Unit</th>
                    <th className="py-2 font-normal">Data</th>
                    <th className="py-2 font-normal">Process</th>
                    <th className="py-2 font-normal">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {units.map((u) => (
                    <tr key={u.name} className="border-b border-black/10">
                      <td className="py-3">
                        {u.name}
                        {u.pick && (
                          <span className="bg-accent-lime/30 ml-2 rounded-full px-2 py-0.5 text-xs text-black/70">
                            Recommended
                          </span>
                        )}
                      </td>
                      <td className="py-3">{u.data}</td>
                      <td className="py-3">{u.process}</td>
                      <td className="py-3">{u.data + u.process}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-surface py-20">
        <Container className="max-w-5xl">
          <p className="text-brand-blue text-sm">Optional module</p>
          <h2 className="font-heading mt-1 text-2xl">
            {PRIVATE_AI_NAME}: fit check
          </h2>
          <p className="mt-2 text-sm text-black/60">
            Added when an organization asks about running a model on its own
            hardware. Four questions, answered from the intake.
          </p>
          <ul className="mt-8 grid gap-4 md:grid-cols-2">
            {privateAiCheck.map((c) => (
              <li key={c.question} className="flex gap-4 rounded-2xl bg-white p-5">
                <span
                  className={`mt-0.5 h-6 shrink-0 rounded-full px-2.5 text-xs leading-6 ${
                    c.ready
                      ? 'bg-accent-lime/30 text-black/70'
                      : 'bg-black/5 text-black/50'
                  }`}
                >
                  {c.ready ? 'Yes' : 'Not yet'}
                </span>
                <div>
                  <p className="font-heading text-base">{c.question}</p>
                  <p className="mt-1 text-sm leading-relaxed text-black/60">
                    {c.answer}
                  </p>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-6 rounded-2xl border border-black/10 bg-white p-6">
            <p className="text-sm text-black/60">Verdict</p>
            <p className="font-heading mt-1 text-xl">Not yet. Revisit after the data audit.</p>
            <p className="mt-2 text-sm leading-relaxed text-black/70">
              The need is real, but a private model would train on the same
              scattered data. Run the hosted pilot under the new AI policy
              first, keeping contract-covered fields out of it, and reassess
              once dispatch data has one source.
            </p>
            <a
              href={PRIVATE_AI_PATH}
              data-cta="private-ai"
              data-cta-label="sample_brief"
              className="text-brand-blue mt-4 inline-flex min-h-6 items-center text-sm underline-offset-4 hover:underline"
            >
              How {PRIVATE_AI_NAME} works →
            </a>
          </div>
        </Container>
      </section>

      <section className="bg-white py-20">
        <Container className="max-w-3xl">
          <h2 className="font-heading text-2xl">Recommended first moves</h2>
          <ol className="mt-6 flex flex-col gap-4">
            {firstMoves.map((move, i) => (
              <li key={move} className="bg-surface flex gap-4 rounded-2xl p-5">
                <span className="font-heading text-brand-blue text-2xl leading-none">
                  {i + 1}
                </span>
                <span className="text-sm leading-relaxed text-black/70">{move}</span>
              </li>
            ))}
          </ol>

          <div className="mt-12 flex flex-col items-start gap-4 border-t border-black/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-black/60">
              Want this for your organization? It starts with the intake.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/#start-here"
                className="text-brand-blue inline-flex min-h-6 items-center text-sm underline-offset-4 hover:underline"
              >
                Back to Start Here
              </Link>
              <Button
                href={enablementIntakeUrl}
                target="_blank"
                rel="noreferrer"
                variant="primary"
              >
                Start the intake
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  )
}
