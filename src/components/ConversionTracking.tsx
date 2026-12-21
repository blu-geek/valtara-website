import { useEffect } from 'react'
import { activeHeroVariant } from '../data/hero'

// Conversion + AI-referral events for Google Analytics 4.
//
// Strictly additive to the existing GA setup in ThirdPartyScripts.tsx: it
// never loads gtag, never calls `config`, and never sends page_view. Events go
// out only through `window.gtag`, which exists only after the visitor has
// accepted analytics cookies — so a visitor who rejects (or hasn't chosen yet)
// sends nothing, exactly as before. Event names avoid GA4's reserved and
// enhanced-measurement names (click, page_view, scroll, file_download, …) so
// nothing already in the GA property is duplicated or overwritten.
//
// Browser-only: mounted inside <ClientOnly>, all work happens in effects and
// event handlers.

type Params = Record<string, string>

function track(event: string, params: Params) {
  if (typeof window.gtag !== 'function') return // no analytics consent
  window.gtag('event', event, { ...params, hero_variant: activeHeroVariant.id })
}

// Where on the page the click happened: nav, footer, hero, or the id of the
// nearest homepage section (start-here, products, contact, …).
function locationOf(el: Element): string {
  if (el.closest('header')) return 'nav'
  if (el.closest('footer')) return 'footer'
  const tagged = el.closest('[data-track-section]')
  if (tagged) return tagged.getAttribute('data-track-section') ?? 'unknown'
  const section = el.closest('section[id], div[id]')
  return section?.id || window.location.pathname
}

// Maps a clicked link to a conversion event. Returns null for links we don't
// track (product/demo outbound links are already covered by GA4's built-in
// outbound-click measurement).
function eventFor(href: string): string | null {
  if (/(^|\/\/)(www\.)?cal\.com\//i.test(href)) return 'book_call_click'
  if (/enablement\.valtara\.ai/i.test(href)) return 'intake_click'
  if (/(csuite|founders|entrepreneurs)\.valtara\.ai/i.test(href)) return 'executive_intake_click'
  if (/#start-here$/.test(href)) return 'start_diagnostic_click'
  if (/#start-here-leaders$/.test(href)) return 'executive_portfolio_click'
  if (href.startsWith('mailto:')) return 'email_click'
  if (href.startsWith('tel:')) return 'phone_click'
  if (/^\/contact\b|valtara\.ai\/contact/i.test(href)) return 'request_build_click'
  return null
}

// AI assistants that send visitors with an identifiable referrer or UTM tag.
const AI_SOURCES: [RegExp, string][] = [
  [/(^|\.)chatgpt\.com$|(^|\.)chat\.openai\.com$/, 'chatgpt'],
  [/(^|\.)perplexity\.ai$/, 'perplexity'],
  [/(^|\.)claude\.ai$/, 'claude'],
  [/^gemini\.google\.com$|^bard\.google\.com$/, 'gemini'],
  [/^copilot\.microsoft\.com$/, 'copilot'],
  [/(^|\.)deepseek\.com$/, 'deepseek'],
  [/(^|\.)you\.com$/, 'you'],
  [/(^|\.)poe\.com$/, 'poe'],
  [/(^|\.)meta\.ai$/, 'meta_ai'],
  [/(^|\.)grok\.com$/, 'grok'],
]

function detectAiSource(): string | null {
  const utm = new URLSearchParams(window.location.search).get('utm_source') ?? ''
  let referrerHost = ''
  try {
    referrerHost = document.referrer ? new URL(document.referrer).hostname : ''
  } catch {
    // malformed referrer — ignore
  }
  for (const [pattern, name] of AI_SOURCES) {
    if (pattern.test(referrerHost) || pattern.test(utm.toLowerCase())) return name
  }
  return null
}

const AI_SENT_KEY = 'valtara-ai-referral-sent'

export function ConversionTracking() {
  useEffect(() => {
    // Captured at mount, before any in-app navigation changes the URL.
    const aiSource = detectAiSource()
    const landingPage = window.location.pathname

    function sendAiReferral() {
      if (!aiSource || typeof window.gtag !== 'function') return
      try {
        if (sessionStorage.getItem(AI_SENT_KEY)) return
        sessionStorage.setItem(AI_SENT_KEY, '1')
      } catch {
        // storage blocked — still send once for this page load
      }
      track('ai_referral', { ai_source: aiSource, landing_page: landingPage })
    }

    function onClick(e: MouseEvent) {
      const link = (e.target as Element | null)?.closest?.('a[href]')
      if (!link) return
      const href = link.getAttribute('href') ?? ''
      const params = {
        location: locationOf(link),
        link_text: ((link as HTMLElement).innerText || link.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 80),
        link_url: href.slice(0, 200),
      }
      // Valtara Private AI: links tagged data-cta="private-ai" (page CTAs,
      // homepage card) and any link to the page (nav). Sent alongside the
      // generic event, so book_call_click and request_build_click still count.
      if (link.getAttribute('data-cta') === 'private-ai' || /\/solutions\/private-ai\b/.test(href)) {
        track('private_ai_cta_click', {
          ...params,
          cta: link.getAttribute('data-cta-label') ?? 'link',
        })
      }
      const event = eventFor(href)
      if (!event) return
      track(event, params)
    }

    // GA may already be loaded (returning visitor) or load later when the
    // visitor accepts; ThirdPartyScripts loads it on the same consent event,
    // so check again on the next tick after that event.
    const onConsent = () => window.setTimeout(sendAiReferral, 0)
    sendAiReferral()
    window.addEventListener('valtara-consent-updated', onConsent)
    document.addEventListener('click', onClick, { capture: true })
    return () => {
      window.removeEventListener('valtara-consent-updated', onConsent)
      document.removeEventListener('click', onClick, { capture: true })
    }
  }, [])

  return null
}
