import { Fragment, type ReactNode } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Container } from '../components/Container'
import { useMeta } from '../hooks/useMeta'
import {
  LEGAL_UPDATED,
  legalDocBySlug,
  legalDocs,
  legalPath,
  type LegalBlock,
  type LegalDoc,
} from '../data/legal'
import { NotFoundPage } from './NotFoundPage'

// /legal/:slug renders one policy from src/data/legal.ts; /legal lists them.
// Light, text-first layout: policies are read, not scanned for visuals.

const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g
const linkClass = 'text-brand-blue underline-offset-2 hover:underline'

/** Renders [label](href) inline links; everything else stays plain text. */
function inline(text: string): ReactNode {
  const out: ReactNode[] = []
  let last = 0
  for (const match of text.matchAll(LINK)) {
    const [whole, label, href] = match
    const at = match.index ?? 0
    if (at > last) out.push(text.slice(last, at))
    out.push(
      href.startsWith('/') ? (
        <Link key={at} to={href} className={linkClass}>
          {label}
        </Link>
      ) : (
        <a
          key={at}
          href={href}
          className={linkClass}
          {...(href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
        >
          {label}
        </a>
      ),
    )
    last = at + whole.length
  }
  if (last < text.length) out.push(text.slice(last))
  return out.map((part, i) => <Fragment key={i}>{part}</Fragment>)
}

function Block({ block }: { block: LegalBlock }) {
  if (block.kind === 'p') {
    return <p className="mt-4 leading-relaxed text-black/75">{inline(block.text)}</p>
  }
  if (block.kind === 'list') {
    return (
      <ul className="mt-4 list-disc space-y-2 pl-6 leading-relaxed text-black/75">
        {block.items.map((item) => (
          <li key={item}>{inline(item)}</li>
        ))}
      </ul>
    )
  }
  return (
    <div className="mt-4 overflow-x-auto rounded-xl border border-black/10">
      <table className="w-full text-left text-sm">
        <thead className="bg-black/[0.03]">
          <tr>
            {block.head.map((h) => (
              <th key={h} scope="col" className="px-4 py-3 font-heading font-normal">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {block.rows.map((row) => (
            <tr key={row[0]} className="border-t border-black/10 align-top">
              {row.map((cell, i) => (
                <td key={i} className="px-4 py-3 leading-relaxed text-black/75">
                  {inline(cell)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function LegalHeader({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <header className="max-w-3xl">
      <p className="text-brand-blue text-sm tracking-wide uppercase">{eyebrow}</p>
      <h1 className="mt-4 text-[40px] leading-[44px] sm:text-[45.28px] sm:leading-[47.09px]">
        {title}
      </h1>
      {children}
    </header>
  )
}

function LegalDocView({ doc }: { doc: LegalDoc }) {
  useMeta({
    title: `${doc.title} | Valtara AI`,
    description: doc.summary,
    canonicalPath: legalPath(doc.slug),
  })

  return (
    <section className="py-32">
      <Container>
        <LegalHeader eyebrow="Legal" title={doc.title}>
          <p className="mt-4 text-sm text-black/50">Last updated {LEGAL_UPDATED}</p>
          {doc.intro.map((text) => (
            <p key={text} className="mt-4 text-lg leading-relaxed text-black/75">
              {inline(text)}
            </p>
          ))}
        </LegalHeader>

        <div className="mt-12 grid gap-12 lg:grid-cols-[220px_minmax(0,1fr)]">
          <nav aria-label="On this page" className="hidden lg:block">
            <ul className="sticky top-28 space-y-2 text-sm">
              {doc.sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="text-black/60 hover:text-black">
                    {s.heading}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="max-w-3xl">
            {doc.sections.map((s) => (
              <section key={s.id} id={s.id} className="scroll-mt-28 border-t border-black/10 pt-8 pb-4 first:border-t-0 first:pt-0">
                <h2 className="text-2xl">{s.heading}</h2>
                {s.blocks.map((block, i) => (
                  <Block key={i} block={block} />
                ))}
              </section>
            ))}

            <p className="mt-12 text-sm text-black/50">
              Other policies:{' '}
              {legalDocs
                .filter((d) => d.slug !== doc.slug)
                .map((d, i) => (
                  <Fragment key={d.slug}>
                    {i > 0 && ' · '}
                    <Link to={legalPath(d.slug)} className={linkClass}>
                      {d.title}
                    </Link>
                  </Fragment>
                ))}
            </p>
          </div>
        </div>
      </Container>
    </section>
  )
}

export function LegalPage() {
  const { slug } = useParams()
  const doc = legalDocBySlug(slug)
  return doc ? <LegalDocView doc={doc} /> : <NotFoundPage />
}

export function LegalIndexPage() {
  useMeta({
    title: 'Legal | Valtara AI',
    description:
      'Valtara AI’s privacy policy, terms of service, cookie policy, intellectual property policy and third-party services.',
    canonicalPath: '/legal',
  })

  return (
    <section className="py-32">
      <Container>
        <LegalHeader eyebrow="Legal" title="Policies and Terms">
          <p className="mt-6 text-lg leading-relaxed text-black/75">
            How we handle your information, the terms for using our sites, and
            who owns what in our work. These apply to valtara.ai and its
            subdomains.
          </p>
        </LegalHeader>
        <ul className="mt-12 grid max-w-4xl gap-4 sm:grid-cols-2">
          {legalDocs.map((doc) => (
            <li key={doc.slug}>
              <Link
                to={legalPath(doc.slug)}
                className="block h-full rounded-2xl border border-black/10 p-6 transition-colors hover:border-black/30"
              >
                <span className="font-heading text-xl">{doc.title}</span>
                <span className="mt-2 block text-sm leading-relaxed text-black/65">
                  {doc.summary}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-sm text-black/50">Last updated {LEGAL_UPDATED}</p>
      </Container>
    </section>
  )
}
