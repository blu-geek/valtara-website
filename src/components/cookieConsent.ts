// Shared cookie-consent state helpers (kept out of the component file so
// React Fast Refresh keeps working). Browser-only: call from effects or
// event handlers, never during render.

export const STORAGE_KEY = 'valtara-cookie-consent'
/** Dispatched by openCookieSettings() (footer link) to reopen the panel. */
export const OPEN_SETTINGS_EVENT = 'valtara-open-cookie-settings'

export interface Consent {
  analytics: boolean
  marketing: boolean
}

export const NO_CONSENT: Consent = { analytics: false, marketing: false }

export function readStoredConsent(): Consent | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as Partial<Consent>
    return { analytics: !!parsed.analytics, marketing: !!parsed.marketing }
  } catch {
    // storage blocked or malformed value — treat as no choice made yet
    return null
  }
}

/** Reopen the cookie preferences panel (used by the footer link). */
export function openCookieSettings() {
  window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT))
}
