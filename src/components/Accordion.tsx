import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'

// Stacked accordion used across the homepage (Services, Start Here, Agents,
// What We Build, Testimonials). One panel open at a time, and one is always
// open, so a section never collapses to a list of bare headers.
//
// - SSR-safe: every panel's content is always rendered (collapsed with a
//   grid-rows transition plus `inert`), so the prerendered HTML carries the
//   full copy for crawlers and AI assistants.
// - Deep links: if the URL hash matches an item id (e.g. /#services-governance,
//   /#start-here-leaders, /#enterprise-ai), that item opens and scrolls into
//   view once the neighbouring panel has finished collapsing.
// - Keeps the clicked header still: when a long panel above collapses, the
//   page would otherwise jump past the item the visitor just opened.

export interface AccordionItem {
  /** DOM id of the item wrapper; also the hash that opens it. */
  id: string
  title: ReactNode
  subtitle?: ReactNode
  /** Small right-aligned detail in the header (hidden on narrow screens). */
  meta?: ReactNode
  content: ReactNode
}

interface AccordionProps {
  items: AccordionItem[]
  defaultOpenId?: string
  tone?: 'light' | 'dark'
  /** Show 01, 02, … before each title. */
  numbered?: boolean
  className?: string
}

/** Open/close transition length — keep in sync with duration-500 below. */
const COLLAPSE_MS = 500

const tones = {
  light: {
    open: 'from-accent-purple/60 via-brand-blue/40 to-accent-purple/60 shadow-[0_0_32px_-12px_rgba(56,152,236,0.55)]',
    closed: 'from-black/10 to-black/10',
    inner: 'bg-white',
    rule: 'border-black/10',
    number: 'text-black/30',
    subtitle: 'text-brand-blue',
    meta: 'text-black/50',
    iconClosed: 'border-black/15 text-black/50',
  },
  dark: {
    open: 'from-accent-purple/70 via-brand-blue/50 to-accent-purple/70 shadow-[0_0_40px_-12px_rgba(124,77,255,0.55)]',
    closed: 'from-white/10 to-white/10',
    inner: 'bg-[#0b0b10]',
    rule: 'border-white/10',
    number: 'text-white/30',
    subtitle: 'text-white/60',
    meta: 'text-white/40',
    iconClosed: 'border-white/20 text-white/60',
  },
}

// Hold an element still on screen while a panel above it collapses: each
// frame, scroll by however far it has drifted, for the length of the
// transition. The page shortens above the visitor instead of jumping.
function holdInPlace(el: HTMLElement, frame: { current: number }) {
  cancelAnimationFrame(frame.current)
  const anchorTop = el.getBoundingClientRect().top
  const until = performance.now() + COLLAPSE_MS + 80
  const step = () => {
    const drift = el.getBoundingClientRect().top - anchorTop
    if (Math.abs(drift) > 0.5) window.scrollBy(0, drift)
    if (performance.now() < until) frame.current = requestAnimationFrame(step)
  }
  frame.current = requestAnimationFrame(step)
}

export function Accordion({
  items,
  defaultOpenId,
  tone = 'light',
  numbered = false,
  className = '',
}: AccordionProps) {
  const [openId, setOpenId] = useState(defaultOpenId ?? items[0]?.id)
  const timer = useRef(0)
  const frame = useRef(0)
  const t = tones[tone]

  useEffect(() => () => cancelAnimationFrame(frame.current), [])

  function settleThen(fn: () => void) {
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(fn, COLLAPSE_MS + 50)
  }

  useEffect(() => {
    function openFromHash() {
      const match = items.find((item) => `#${item.id}` === window.location.hash)
      if (!match) return
      setOpenId(match.id)
      settleThen(() =>
        document.getElementById(match.id)?.scrollIntoView({ block: 'start' }),
      )
    }
    openFromHash()
    window.addEventListener('hashchange', openFromHash)
    return () => {
      window.clearTimeout(timer.current)
      window.removeEventListener('hashchange', openFromHash)
    }
    // Item ids are static per section; re-binding on every render isn't needed.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  function open(id: string) {
    if (id === openId) return
    setOpenId(id)
    const el = document.getElementById(id)
    if (el) holdInPlace(el, frame)
  }

  return (
    <div className={`flex flex-col gap-4 ${className}`}>
      {items.map((item, index) => {
        const isOpen = item.id === openId
        const buttonId = `${item.id}-button`
        const panelId = `${item.id}-panel`
        return (
          <div
            key={item.id}
            id={item.id}
            className={`scroll-mt-28 rounded-2xl bg-gradient-to-br p-px transition-shadow duration-300 ${
              isOpen ? t.open : t.closed
            }`}
          >
            <div className={`rounded-[15px] ${t.inner}`}>
              <h3>
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => open(item.id)}
                  className="flex w-full items-center gap-4 px-5 py-5 text-left sm:gap-5 md:px-8 md:py-6"
                >
                  {numbered && (
                    <span
                      aria-hidden="true"
                      className={`font-heading text-sm tabular-nums transition-colors ${
                        isOpen ? 'text-brand-blue' : t.number
                      }`}
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  )}
                  <span className="flex min-w-0 flex-1 flex-col">
                    <span className="font-heading text-xl sm:text-2xl md:text-3xl">
                      {item.title}
                    </span>
                    {item.subtitle && (
                      <span className={`mt-1 text-sm md:text-base ${t.subtitle}`}>
                        {item.subtitle}
                      </span>
                    )}
                  </span>
                  {item.meta && (
                    <span className={`hidden shrink-0 text-sm md:block ${t.meta}`}>
                      {item.meta}
                    </span>
                  )}
                  <span
                    aria-hidden="true"
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                      isOpen
                        ? 'border-brand-blue bg-brand-blue rotate-45 text-white'
                        : t.iconClosed
                    }`}
                  >
                    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none">
                      <path
                        d="M8 2v12M2 8h12"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </button>
              </h3>

              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                inert={!isOpen}
                className={`grid transition-[grid-template-rows] duration-500 ease-out motion-reduce:transition-none ${
                  isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                }`}
              >
                <div className="overflow-hidden">
                  <div className={`border-t px-5 pt-6 pb-8 md:px-8 ${t.rule}`}>
                    {item.content}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
