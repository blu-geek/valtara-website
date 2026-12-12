import { useEffect } from 'react'
import { STORAGE_KEY } from './cookieConsent'

declare global {
  interface Window {
    dataLayer: unknown[]
    gtag: (...args: unknown[]) => void
    ValtAssistant?: { open: () => void; close: () => void; destroy: () => void }
  }
}

const GA_MEASUREMENT_ID = 'G-L6VLE6FVH2'
const VALT_SCRIPT_ID = 'valt-assistant'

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

// Valt, the site's own chat assistant (public/assistant/valt.js, API in
// api/chat.js and api/lead.js). It replaced the GoHighLevel / LeadConnector
// widget on 2026-12-12. Valt is first-party: no cookies, no third-party
// requests, history in sessionStorage only. So it needs no consent; it only
// waits until the visitor has made a cookie choice, so it never sits on top of
// the banner (data-wait-consent).
function loadValt() {
  if (document.getElementById(VALT_SCRIPT_ID)) return
  const script = document.createElement('script')
  script.id = VALT_SCRIPT_ID
  script.src = '/assistant/valt.js'
  script.defer = true
  script.dataset.site = 'valtara'
  script.dataset.api = '/api'
  script.dataset.waitConsent = STORAGE_KEY
  document.body.appendChild(script)
}

function unloadValt() {
  window.ValtAssistant?.destroy()
  document.getElementById(VALT_SCRIPT_ID)?.remove()
}

interface StoredConsent {
  analytics?: boolean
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

// Mounted once in MarketingLayout, not PrototypeLayout — prototypes are
// internal demos, not marketing surfaces, so Valt is removed there too.
// GA4 needs analytics consent.
export function ThirdPartyScripts() {
  useEffect(() => {
    function checkConsent() {
      if (readConsent()?.analytics) loadGoogleAnalytics()
    }

    loadValt()
    checkConsent()
    window.addEventListener('valtara-consent-updated', checkConsent)
    return () => {
      window.removeEventListener('valtara-consent-updated', checkConsent)
      unloadValt()
    }
  }, [])

  return null
}
