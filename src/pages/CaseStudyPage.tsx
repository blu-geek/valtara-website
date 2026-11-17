import { useParams } from 'react-router-dom'
import { Container } from '../components/Container'
import { Button } from '../components/Button'
import { BrowserFrame } from '../components/BrowserFrame'
import { useMeta } from '../hooks/useMeta'
import { findPublishedCaseStudy } from '../data/caseStudies'
import type { CaseStudy } from '../data/caseStudies'
import { NotFoundPage } from './NotFoundPage'

// /case-studies/:slug. Only `verified: true` entries resolve; drafts (and
// unknown slugs) fall through to the 404, so unconfirmed material can never
// be reached by URL.
export function CaseStudyPage() {
  const { slug } = useParams()
  const study = findPublishedCaseStudy(slug)

  if (!study) return <NotFoundPage />
  return <CaseStudyDetail key={study.slug} study={study} />
}

function CaseStudyDetail({ study }: { study: CaseStudy }) {
  useMeta({
    title: `${study.title} Case Study | Valtara AI`,
    description: study.summary,
    canonicalPath: `/case-studies/${study.slug}`,
    image: study.image,
  })

  return (
    <>
      <section className="relative overflow-hidden bg-black py-28 text-white md:py-36">
        <div
          aria-hidden="true"
          className="bg-brand-blue/20 pointer-events-none absolute top-0 left-1/4 h-96 w-96 -translate-y-1/2 rounded-full blur-3xl"
        />
        <Container className="relative max-w-4xl">
          <p className="text-brand-blue text-sm tracking-wide uppercase">
            Case Study · {study.industry}
          </p>
          <h1 className="mt-4 text-[45.28px] leading-[47.09px]">{study.title}</h1>
          <p className="mt-2 text-white/60">{study.client}</p>
          <p className="mt-6 text-lg leading-relaxed text-white/70">{study.summary}</p>
        </Container>
      </section>

      <section className="bg-white py-24">
        <Container className="grid max-w-5xl gap-12 lg:grid-cols-2">
          <div className="flex flex-col gap-10">
            <div>
              <h2 className="font-heading text-2xl">The problem</h2>
              <p className="mt-3 leading-relaxed text-black/70">{study.problem}</p>
            </div>
            <div>
              <h2 className="font-heading text-2xl">The approach</h2>
              <p className="mt-3 leading-relaxed text-black/70">{study.approach}</p>
            </div>
          </div>
          {study.image && (
            <BrowserFrame
              image={study.image}
              imageAlt={study.imageAlt ?? study.title}
              label={study.href?.replace(/^https?:\/\//, '') ?? study.title}
            />
          )}
        </Container>
      </section>

      {study.results.length > 0 && (
        <section className="bg-surface py-24">
          <Container className="max-w-5xl">
            <h2 className="font-heading text-2xl">Measured results</h2>
            <dl className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {study.results.map((result) => (
                <div key={result.metric} className="rounded-2xl bg-white p-6">
                  <dt className="text-sm text-black/60">{result.metric}</dt>
                  <dd className="font-heading mt-2 text-2xl">{result.value}</dd>
                  <dd className="mt-2 text-xs text-black/40">Source: {result.source}</dd>
                </div>
              ))}
            </dl>
          </Container>
        </section>
      )}

      {study.quote && (
        <section className="bg-black py-24 text-white">
          <Container className="max-w-4xl text-center">
            <blockquote className="font-heading text-2xl leading-relaxed sm:text-3xl">
              “{study.quote.text}”
            </blockquote>
            <p className="mt-8 text-white/60">{study.quote.attribution}</p>
          </Container>
        </section>
      )}

      {study.href && (
        <section className="bg-white py-20">
          <Container className="flex justify-center">
            <Button href={study.href} target="_blank" rel="noreferrer" variant="primary">
              Explore {study.title} →
            </Button>
          </Container>
        </section>
      )}
    </>
  )
}
