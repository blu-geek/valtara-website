import { Fragment, type ReactNode } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useMeta } from '../hooks/useMeta'
import {
  LEGAL_ENTITY,
  LEGAL_UPDATED,
  legalDocBySlug,
  legalDocs,
  legalPath,
  type LegalBlock,
  type LegalDoc,
} from '../data/legal'
import { NotFoundPage } from './NotFoundPage'

// /legal/:slug renders one policy from src/data/legal.ts; /legal lists them.
//
// Design: reproduces the original legal.valtara.ai pages (Aug 2025 sources in
// Digital Minute Book/Legal/GDPR/*.html), not the marketing theme: navy
// gradient backdrop, white 900px card, gradient header with a light 2.5rem
// title, meta box, #0f3460 section headings with a short accent underline,
// and the same card, retention, highlight and info-box components. Site nav
// and footer stay around it.

const NAVY = '#0f3460'
const GRADIENT = 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)'
const FONT = "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"

const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g
const linkClass = 'font-medium text-[#0f3460] underline-offset-2 hover:underline'

/** Renders [label](href) inline links; everything else stays plain text. */
function inline(text: string, className = linkClass): ReactNode {
  const out: ReactNode[] = []
  let last = 0
  for (const match of text.matchAll(LINK)) {
    const [whole, label, href] = match
    const at = match.index ?? 0
    if (at > last) out.push(text.slice(last, at))
    out.push(
      href.startsWith('/') ? (
        <Link key={at} to={href} className={className}>
          {label}
        </Link>
      ) : (
        <a
          key={at}
          href={href}
          className={className}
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

const hoverCard =
  'rounded-lg border border-[#e0e0e0] bg-white p-[15px] transition-all duration-200 hover:border-[#0f3460] hover:shadow-[0_2px_8px_rgba(15,52,96,0.1)]'
const accentPanel = 'rounded-[10px] border-l-4 border-[#0f3460] bg-[#f8f9fa]'

function Bullets({ items, color = NAVY }: { items: string[]; color?: string }) {
  return (
    <ul className="my-[15px]">
      {items.map((item) => (
        <li key={item} className="relative py-2 pl-[25px] text-[#444]">
          <span aria-hidden="true" className="absolute left-0 font-bold" style={{ color }}>
            •
          </span>
          {inline(item)}
        </li>
      ))}
    </ul>
  )
}

function Block({ block }: { block: LegalBlock }) {
  switch (block.kind) {
    case 'p':
      return <p className="mb-[15px] text-justify text-[#444]">{inline(block.text)}</p>
    case 'list':
      return <Bullets items={block.items} />
    case 'table': {
      // Card grid (provider-item / right-item). Extra columns become labelled lines.
      const [, ...labels] = block.head
      return (
        <div className="my-5 grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-[15px]">
          {block.rows.map((row) => (
            <div key={row[0]} className={hoverCard}>
              <strong className="mb-[5px] block text-[#0f3460]">{row[0]}</strong>
              {row.length === 2 ? (
                <span className="text-[#444]">{inline(row[1])}</span>
              ) : (
                row.slice(1).map((cell, i) => (
                  <span key={i} className="block text-sm text-[#444]">
                    {i > 0 && <span className="text-[#666]">{labels[i]}: </span>}
                    {inline(cell)}
                  </span>
                ))
              )}
            </div>
          ))}
        </div>
      )
    }
    case 'accent':
      return (
        <div className="my-5 grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-[15px]">
          {block.cards.map((c) => (
            <div
              key={c.title}
              className={`${accentPanel} p-5 transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_5px_15px_rgba(0,0,0,0.1)]`}
            >
              <h4 style={{ fontFamily: FONT }} className="mb-2.5 text-[1.1rem] font-semibold text-[#0f3460]">{c.title}</h4>
              <p className="m-0 text-[0.95rem] text-[#666]">{inline(c.text)}</p>
            </div>
          ))}
        </div>
      )
    case 'rows':
      return (
        <div className={`${accentPanel} my-5 p-5`}>
          <h4 style={{ fontFamily: FONT }} className="mb-[15px] font-semibold text-[#0f3460]">{block.title}</h4>
          {block.rows.map(([k, v]) => (
            <div
              key={k}
              className="flex flex-col gap-1 border-b border-[#e0e0e0] py-2.5 last:border-b-0 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
            >
              <strong className="text-[#0f3460]">{k}:</strong>
              <span className="text-[#444] sm:text-right">{v}</span>
            </div>
          ))}
        </div>
      )
    case 'highlight':
      return (
        <div className="my-5 rounded-[10px] p-5 text-center text-white" style={{ background: GRADIENT }}>
          <p className="m-0 text-[1.1rem] font-medium">{inline(block.text, 'underline')}</p>
        </div>
      )
    case 'box': {
      const warning = block.tone === 'warning'
      return (
        <div
          className={`my-5 rounded-[10px] border p-5 ${
            warning ? 'border-[#f5c6cb] bg-[#f8d7da]' : 'border-[#bee5eb] bg-[#d1ecf1]'
          }`}
        >
          <h4 style={{ fontFamily: FONT }} className={`mb-[15px] text-[1.1rem] font-semibold ${warning ? 'text-[#721c24]' : 'text-[#0c5460]'}`}>
            {block.title}
          </h4>
          <Bullets items={block.items} color={warning ? '#721c24' : '#0c5460'} />
        </div>
      )
    }
  }
}

function SectionHeading({ children }: { children: ReactNode }) {
  return (
    <h2 style={{ fontFamily: FONT }} className="relative mb-5 border-b-2 border-[#f0f0f0] pb-2.5 text-[1.5rem] font-normal text-[#0f3460] sm:text-[1.8rem]">
      {children}
      <span aria-hidden="true" className="absolute -bottom-0.5 left-0 h-0.5 w-[60px] bg-[#0f3460]" />
    </h2>
  )
}

/** Navy backdrop + white card + gradient header, as on legal.valtara.ai. */
function LegalShell({ title, subtitle, children }: { title: string; subtitle: string; children: ReactNode }) {
  return (
    <section className="px-3 pt-28 pb-16 sm:px-5 sm:pt-32" style={{ background: GRADIENT, fontFamily: FONT }}>
      <article className="mx-auto max-w-[900px] overflow-hidden rounded-[15px] bg-white leading-[1.6] text-[#333] shadow-[0_20px_40px_rgba(0,0,0,0.15)]">
        <header className="px-[30px] py-10 text-center text-white" style={{ background: GRADIENT }}>
          <h1 style={{ fontFamily: FONT }} className="mb-2.5 text-[2rem] font-light tracking-[1px] sm:text-[2.5rem]">{title}</h1>
          <p className="text-[1.1rem] font-light opacity-90">{subtitle}</p>
        </header>
        <div className="px-5 py-[30px] sm:px-[30px] sm:py-10">{children}</div>
      </article>
    </section>
  )
}

function Divider() {
  return (
    <div
      aria-hidden="true"
      className="my-[30px] h-0.5 rounded-[1px]"
      style={{ background: `linear-gradient(90deg, transparent, ${NAVY}, transparent)` }}
    />
  )
}

function LegalDocView({ doc }: { doc: LegalDoc }) {
  useMeta({
    title: `${doc.title} | Valtara AI`,
    description: doc.summary,
    canonicalPath: legalPath(doc.slug),
  })

  const contact = doc.sections.find((s) => s.id === 'contact')
  const body = doc.sections.filter((s) => s.id !== 'contact')

  return (
    <LegalShell title={doc.title} subtitle={doc.subtitle}>
      <div className={`${accentPanel} mb-[30px] rounded-l-none rounded-r-lg p-5`}>
        <p className="my-[5px] text-[0.95rem] text-[#666]">
          <strong className="text-[#333]">Effective Date:</strong> {LEGAL_UPDATED}
        </p>
        <p className="my-[5px] text-[0.95rem] text-[#666]">
          <strong className="text-[#333]">Last Updated:</strong> {LEGAL_UPDATED}
        </p>
        <p className="my-[5px] text-[0.95rem] text-[#666]">
          <strong className="text-[#333]">Company:</strong> {LEGAL_ENTITY} (&ldquo;Valtara&rdquo;, &ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;)
        </p>
      </div>

      <div className="mb-10">
        {doc.intro.map((text) => (
          <p key={text} className="mb-[15px] text-justify text-[#444]">
            {inline(text)}
          </p>
        ))}
      </div>

      <nav aria-label="On this page" className={`${accentPanel} mb-10 p-5`}>
        <h3 style={{ fontFamily: FONT }} className="mb-2.5 font-semibold text-[#0f3460]">Contents</h3>
        <ol className="grid gap-x-6 gap-y-1 text-[0.95rem] sm:grid-cols-2">
          {doc.sections.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className="text-[#444] hover:text-[#0f3460] hover:underline">
                {s.heading}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <Divider />

      {body.map((s) => (
        <section key={s.id} id={s.id} className="mb-10 scroll-mt-28">
          <SectionHeading>{s.heading}</SectionHeading>
          {s.blocks.map((block, i) => (
            <Block key={i} block={block} />
          ))}
        </section>
      ))}

      {contact && (
        <section id="contact" className={`${accentPanel} mt-[30px] scroll-mt-28 p-[25px]`}>
          <h3 style={{ fontFamily: FONT }} className="mb-[15px] text-[1.3rem] font-semibold text-[#0f3460]">{contact.heading}</h3>
          {contact.blocks.map((block, i) => (
            <Block key={i} block={block} />
          ))}
        </section>
      )}

      <Divider />

      <p className="text-center text-[0.95rem] text-[#666]">
        Related policies:{' '}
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
    </LegalShell>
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
    <LegalShell title="Legal & Policies" subtitle="Valtara.ai - Data Protection, Privacy & Terms">
      <p className="mb-[30px] text-justify text-[#444]">
        How we handle your information, the terms for using our sites, and who
        owns what in our work. These policies apply to valtara.ai and its
        subdomains. Last updated {LEGAL_UPDATED}.
      </p>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-5">
        {legalDocs.map((doc) => (
          <Link
            key={doc.slug}
            to={legalPath(doc.slug)}
            className={`${accentPanel} block p-5 transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_5px_15px_rgba(0,0,0,0.1)]`}
          >
            <h2 style={{ fontFamily: FONT }} className="mb-2.5 text-[1.1rem] font-semibold text-[#0f3460]">{doc.title}</h2>
            <p className="m-0 text-[0.95rem] text-[#666]">{doc.summary}</p>
          </Link>
        ))}
      </div>
    </LegalShell>
  )
}
