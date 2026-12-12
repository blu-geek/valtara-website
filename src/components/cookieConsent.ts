// Shared cookie-consent state helpers (kept out of the component file so
// React Fast Refresh keeps working). Browser-only: call from effects or
// event handlers, never during render.

export const STORAGE_KEY = 'valtara-cookie-consent'
/** Dispatched by openCookieSettings() (footer link) to reopen the panel. */
export const OPEN_SETTINGS_EVENT = 'valtara-open-cookie-settings'

// One optional category since GHL was removed (2026-12-12): Valt, the chat
// assistant, is first-party and sets no cookies, so "marketing" has nothing
// left to gate. Older stored values may still carry a `marketing` key; it is
// ignored.
export interface Consent {
  analytics: boolean
}

export const NO_CONSENT: Consent = { analytics: false }

export function readStoredConsent(): Consent | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as Partial<Consent>
    return { analytics: !!parsed.analytics }
  } catch {
    // storage blocked or malformed value — treat as no choice made yet
    return null
  }
}

/** Reopen the cookie preferences panel (used by the footer link). */
export function openCookieSettings() {
  window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT))
}
