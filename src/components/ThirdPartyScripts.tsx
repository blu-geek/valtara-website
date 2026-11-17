import { useEffect } from 'react'

declare global {
  interface Window {
    dataLayer: unknown[]
    gtag: (...args: unknown[]) => void
  }
}

const STORAGE_KEY = 'valtara-cookie-consent'
const GA_MEASUREMENT_ID = 'G-L6VLE6FVH2'
const CHAT_WIDGET_ID = '67ff121f119caa7e6578236b'
const MOBILE_QUERY = '(max-width: 767px)'
// Chat loads on the first sign of intent: scrolling past half a viewport,
// or this long on the page — whichever comes first.
const CHAT_SCROLL_FRACTION = 0.5
const CHAT_DELAY_MS = 20_000

function loadGoogleAnalytics() {
  if (document.getElementById('ga4-script')) return

  const script = document.createElement('script')
  script.id = 'ga4-script'
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`
  document.head.appendChild(script)

  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer.push(args)
  }
  window.gtag('js', new Date())
  window.gtag('config', GA_MEASUREMENT_ID)
}

// Loads the GoHighLevel / LeadConnector chat widget (same three tags as the
// GHL embed snippet). Not called before marketing consent — see
// ThirdPartyScripts below for why.
function loadChatWidget() {
  if (document.querySelector(`script[data-widget-id="${CHAT_WIDGET_ID}"]`)) return

  if (window.matchMedia(MOBILE_QUERY).matches) suppressChatGreeting()

  const esmScript = document.createElement('script')
  esmScript.type = 'module'
  esmScript.src = 'https://widgets.leadconnectorhq.com/chat-widget/chat-widget.esm.js'
  document.body.appendChild(esmScript)

  const nomoduleScript = document.createElement('script')
  nomoduleScript.setAttribute('nomodule', '')
  nomoduleScript.src = 'https://widgets.leadconnectorhq.com/chat-widget/chat-widget.js'
  nomoduleScript.setAttribute(
    'data-resources-url',
    'https://widgets.leadconnectorhq.com/chat-widget/chat-widget.js',
  )
  document.body.appendChild(nomoduleScript)

  const loaderScript = document.createElement('script')
  loaderScript.src = 'https://widgets.leadconnectorhq.com/loader.js'
  loaderScript.setAttribute(
    'data-resources-url',
    'https://widgets.leadconnectorhq.com/chat-widget/loader.js',
  )
  loaderScript.setAttribute('data-widget-id', CHAT_WIDGET_ID)
  document.body.appendChild(loaderScript)
}

// The "Hi! I am Valt..." greeting bubble is driven by the widget's dashboard
// config (`show-prompt: true`), which loader.js fetches and copies onto the
// <chat-widget> element as properties right before appending it to <body>.
// Data-attributes on the loader tag can't override it (the fetched config
// is applied after them), so on phones we flip the same properties off the
// moment the element is inserted, before the component's first render. The
// launcher button and chat itself are untouched.
function suppressChatGreeting() {
  const silence = (el: Element) => {
    Object.assign(el, { showPrompt: false, enableRevisitMessage: false })
  }
  const existing = document.querySelector('chat-widget')
  if (existing) silence(existing)
  const observer = new MutationObserver((records) => {
    for (const record of records) {
      for (const node of record.addedNodes) {
        if (node instanceof Element && node.tagName === 'CHAT-WIDGET') {
          silence(node)
          observer.disconnect()
          return
        }
      }
    }
  })
  observer.observe(document.body, { childList: true })
  // Stop watching if the widget never shows up (blocked, offline).
  window.setTimeout(() => observer.disconnect(), 30_000)
}

interface StoredConsent {
  analytics?: boolean
  marketing?: boolean
}

function readConsent(): StoredConsent | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as StoredConsent) : null
  } catch {
    // blocked storage or malformed value — treat as no consent given
    return null
  }
}

// Loads the live site's real third-party integrations (GHL LeadConnector
// chat widget + GA4) that the original Phase 1 audit missed, since it only
// captured DOM/CSS/copy, not <script> embeds. Mounted once in
// MarketingLayout, not PrototypeLayout — prototypes are internal demos, not
// marketing surfaces.
//
// Consent gating:
// - GA4 needs analytics consent.
// - The chat widget needs marketing consent. Measured on 2026-11-17: as
//   soon as it loads it writes visitor/session identifiers to localStorage
//   (v2_session_history_*, v3_first_session_event_*,
//   v2_contact_session_*_session_id), does an IP geo-location lookup, and
//   POSTs to GHL's attribution service (services.msgsndr.com
//   /attribution_service/user_session_v3/create_session) — marketing
//   attribution, not something the page needs to work. It used to load
//   unconditionally on mount.
// Once consent is in place the widget still waits for intent (scroll or
// CHAT_DELAY_MS on the page), so it never pops up over the first screen.
// The cookie banner is gone by the time consent exists, so the chat
// launcher and the banner are never on screen together.
export function ThirdPartyScripts() {
  useEffect(() => {
    const mountedAt = Date.now()
    let chatArmed = false
    let chatTimer: number | undefined

    function onScroll() {
      if (window.scrollY > window.innerHeight * CHAT_SCROLL_FRACTION) loadChat()
    }

    function disarmChat() {
      window.removeEventListener('scroll', onScroll)
      if (chatTimer !== undefined) window.clearTimeout(chatTimer)
      chatTimer = undefined
    }

    function loadChat() {
      disarmChat()
      loadChatWidget()
    }

    function armChat() {
      if (chatArmed) return
      chatArmed = true
      window.addEventListener('scroll', onScroll, { passive: true })
      chatTimer = window.setTimeout(
        loadChat,
        Math.max(0, CHAT_DELAY_MS - (Date.now() - mountedAt)),
      )
      onScroll()
    }

    function checkConsent() {
      const consent = readConsent()
      if (!consent) return
      if (consent.analytics) loadGoogleAnalytics()
      if (consent.marketing) armChat()
    }

    checkConsent()
    window.addEventListener('valtara-consent-updated', checkConsent)
    return () => {
      window.removeEventListener('valtara-consent-updated', checkConsent)
      disarmChat()
    }
  }, [])

  return null
}
