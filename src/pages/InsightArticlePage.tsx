import { Link, useParams } from 'react-router-dom'
import { Container } from '../components/Container'
import { useMeta } from '../hooks/useMeta'
import {
  formatInsightDate,
  getInsight,
  parseInline,
  type Insight,
} from '../data/insights'
import { NotFoundPage } from './NotFoundPage'

// /blog/:slug (formerly /insights/:slug). Drafts 404 in production and render under `npm run dev`
// (see getInsight). scripts/prerender.mjs emits the same article as static
// semantic HTML, plus Article JSON-LD, for crawlers that don't run JS.
export function InsightArticlePage() {
  const { slug } = useParams()
  const insight = getInsight(slug)

  if (!insight) return <NotFoundPage />
  return <InsightArticle key={insight.slug} insight={insight} />
}

function Paragraph({ text }: { text: string }) {
  return (
    <p className="mt-4 leading-relaxed text-black/80">
      {parseInline(text).map((token, i) =>
        token.type === 'link' ? (
          <a
            key={i}
            href={token.href}
            target="_blank"
            rel="noreferrer"
            className="text-brand-blue underline"
          >
            {token.text}
          </a>
        ) : (
          <span key={i}>{token.text}</span>
        ),
      )}
    </p>
  )
}

function InsightArticle({ insight }: { insight: Insight }) {
  useMeta({
    title: `${insight.title} | Valtara AI`,
    description: insight.description,
    robots: insight.draft ? 'noindex, nofollow' : undefined,
    canonicalPath: `/blog/${insight.slug}`,
    image: insight.image,
  })

  return (
    <article>
      <header className="relative overflow-hidden bg-black py-28 text-white md:py-36">
        <div
          aria-hidden="true"
          className="bg-brand-blue/20 pointer-events-none absolute right-0 bottom-0 h-72 w-72 translate-y-1/3 rounded-full blur-3xl"
        />
        <Container className="relative max-w-3xl">
          <Link
            to="/blog"
            className="font-body text-brand-blue text-sm tracking-wide uppercase"
          >
            Insights
          </Link>
          {insight.draft && (
            <span className="ml-3 rounded-full bg-white/10 px-3 py-1 text-xs text-white/70">
              Draft (dev preview only)
            </span>
          )}
          <h1 className="mt-4 text-[45.28px] leading-[47.09px]">
            {insight.title}
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-white/70">
            {insight.description}
          </p>
          <p className="mt-6 text-sm text-white/50">
            By {insight.author} ·{' '}
            <time dateTime={insight.date}>{formatInsightDate(insight.date)}</time>
          </p>
        </Container>
      </header>
      {insight.image && (
        <Container className="-mt-12 max-w-4xl">
          <img
            src={insight.image}
            alt={insight.imageAlt ?? ''}
            width="1200"
            height="630"
            className="block w-full rounded-2xl shadow-lg"
          />
        </Container>
      )}

      <section className="bg-white py-24">
        <Container className="max-w-3xl">
          {insight.sections.map((section) => (
            <section key={section.heading} className="mt-12 first:mt-0">
              <h2 className="text-3xl leading-tight">{section.heading}</h2>
              {section.paragraphs.map((paragraph, i) => (
                <Paragraph key={i} text={paragraph} />
              ))}
            </section>
          ))}

          <section className="border-border mt-16 border-t pt-10">
            <h2 className="text-2xl">Sources</h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm text-black/70">
              {insight.sources.map((source) => (
                <li key={source.url}>
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-brand-blue underline"
                  >
                    {source.label}
                  </a>
                </li>
              ))}
            </ol>
          </section>

          <p className="mt-16">
            <Link to="/blog" className="text-brand-blue underline">
              ← All insights
            </Link>
          </p>
        </Container>
      </section>
    </article>
  )
}
