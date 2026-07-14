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

// Functional (session continuity, lead capture), so — matching the live
// site's behavior — this loads regardless of analytics/marketing consent.
function loadChatWidget() {
  if (document.querySelector(`script[data-widget-id="${CHAT_WIDGET_ID}"]`)) return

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

// Loads the live site's real third-party integrations (GHL LeadConnector
// chat widget + GA4) that the original Phase 1 audit missed, since it only
// captured DOM/CSS/copy, not <script> embeds. GA4 is properly gated behind
// cookie consent this time — the live site doesn't bother, but we should.
// Mounted once in MarketingLayout, not PrototypeLayout — prototypes are
// internal demos, not marketing surfaces.
export function ThirdPartyScripts() {
  useEffect(() => {
    loadChatWidget()

    function checkConsent() {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (!raw) return
      try {
        const consent = JSON.parse(raw) as { analytics?: boolean }
        if (consent.analytics) loadGoogleAnalytics()
      } catch {
        // malformed storage value — treat as no consent given
      }
    }

    checkConsent()
    window.addEventListener('valtara-consent-updated', checkConsent)
    return () => window.removeEventListener('valtara-consent-updated', checkConsent)
  }, [])

  return null
}
