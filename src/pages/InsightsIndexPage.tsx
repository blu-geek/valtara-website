import { Link } from 'react-router-dom'
import { Container } from '../components/Container'
import { useMeta } from '../hooks/useMeta'
import { formatInsightDate, publishedInsights } from '../data/insights'

const PODCAST_URL = 'https://open.spotify.com/show/5QlCRINKbLxHgqUl51esZe'

// /blog index (formerly /insights). Lists published posts only (draft: true posts are
// hidden — see src/data/insights.ts). scripts/prerender.mjs emits the same
// structure as static HTML for crawlers that don't run JS; keep the copy
// here and there in sync.
export function InsightsIndexPage() {
  useMeta({
    title: 'Insights | Valtara AI',
    description:
      'Short, sourced analysis on how organizations actually adopt AI, from the team that builds it. Every statistic links to its source.',
    canonicalPath: '/blog',
  })

  return (
    <>
      <section className="relative overflow-hidden bg-black py-28 text-white md:py-36">
        <div
          aria-hidden="true"
          className="bg-accent-purple/20 pointer-events-none absolute top-0 left-1/4 h-96 w-96 -translate-y-1/2 rounded-full blur-3xl"
        />
        <Container className="relative max-w-3xl">
          <span className="font-body text-brand-blue text-sm tracking-wide uppercase">
            Insights
          </span>
          <h1 className="mt-4 text-[45.28px] leading-[47.09px]">
            AI adoption, with the sources attached
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-white/70">
            Short, sourced analysis on how organizations actually adopt AI,
            from the team that builds it. Every statistic links to its
            source. No invented case studies.
          </p>
        </Container>
      </section>

      <section className="bg-white py-24">
        <Container className="max-w-3xl">
          {publishedInsights.length === 0 ? (
            <div className="border-border rounded-2xl border p-8">
              <h2 className="text-2xl">The first articles are in review.</h2>
              <p className="mt-3 text-black/70">
                Until they publish, hear the same thinking on{' '}
                <a
                  href={PODCAST_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="text-brand-blue underline"
                >
                  Cognitive Code
                </a>
                , the Valtara AI podcast.
              </p>
            </div>
          ) : (
            <ul className="divide-border divide-y">
              {publishedInsights.map((insight) => (
                <li key={insight.slug} className="py-8 first:pt-0">
                  <article>
                    <time
                      dateTime={insight.date}
                      className="text-sm text-black/50"
                    >
                      {formatInsightDate(insight.date)}
                    </time>
                    <h2 className="mt-2 text-2xl leading-snug">
                      <Link
                        to={`/blog/${insight.slug}`}
                        className="hover:text-brand-blue"
                      >
                        {insight.title}
                      </Link>
                    </h2>
                    <p className="mt-3 text-black/70">{insight.description}</p>
                  </article>
                </li>
              ))}
            </ul>
          )}
        </Container>
      </section>
    </>
  )
}
