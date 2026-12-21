import { useEffect, useState } from 'react'
import {
  NO_CONSENT,
  OPEN_SETTINGS_EVENT,
  STORAGE_KEY,
  readStoredConsent,
  type Consent,
} from './cookieConsent'

const POLICY_URL = '/legal/cookies'

const outlineButton =
  'rounded-full border border-white/30 px-5 py-2.5 text-sm transition-colors hover:bg-white/10'

const gradientButton =
  'rounded-full bg-gradient-to-r from-brand-blue to-accent-purple px-5 py-2.5 text-sm text-white ring-1 ring-white/25 shadow-[0_0_18px_-4px_rgba(124,77,255,0.6),0_0_12px_-4px_rgba(56,152,236,0.5)] transition-all hover:shadow-[0_0_28px_-4px_rgba(124,77,255,0.8),0_0_20px_-4px_rgba(56,152,236,0.65)] hover:ring-white/40'

// Copy per audit/site-audit.md — "Cookie banner" section. Consent choice is
// stored in localStorage and broadcast via `valtara-consent-updated`, which
// ThirdPartyScripts listens for (GA4 needs analytics). Valt, the chat
// assistant, waits for any choice so it never sits on top of this banner.
//
// SSR-safe: renders nothing on the server and on the first client render;
// localStorage is only read inside the effect.
export function CookieConsentBanner() {
  const [visible, setVisible] = useState(false)
  const [settingsOpen, setSettingsOpen] = useState(false)
  // Optional categories start OFF: nothing non-essential is pre-ticked until
  // the visitor opts in. A returning visitor's stored choice replaces this.
  const [consent, setConsent] = useState<Consent>(NO_CONSENT)

  useEffect(() => {
    const stored = readStoredConsent()
    // eslint-disable-next-line react-hooks/set-state-in-effect -- must read storage after mount to stay SSR-identical
    if (stored) setConsent(stored)
    else setVisible(true)

    // Footer "Cookie settings" link: reopen the panel showing the current
    // choice, so withdrawing consent is as easy as giving it.
    function onOpenSettings() {
      setConsent(readStoredConsent() ?? NO_CONSENT)
      setVisible(true)
      setSettingsOpen(true)
    }
    window.addEventListener(OPEN_SETTINGS_EVENT, onOpenSettings)
    return () => window.removeEventListener(OPEN_SETTINGS_EVENT, onOpenSettings)
  }, [])

  function save(choice: Consent) {
    const previous = readStoredConsent()
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(choice))
    } catch {
      // storage blocked — the choice still applies for this page view
    }
    // Withdrawal: GA4 can't be cleanly unloaded once injected, so reload —
    // ThirdPartyScripts then only loads what the new choice allows.
    const withdrawn = previous?.analytics && !choice.analytics
    if (withdrawn) {
      window.location.reload()
      return
    }
    window.dispatchEvent(
      new CustomEvent('valtara-consent-updated', { detail: choice }),
    )
    setVisible(false)
    setSettingsOpen(false)
  }

  function closeSettings() {
    setSettingsOpen(false)
    // Reopened from the footer by a visitor who already chose: closing
    // without saving shouldn't leave the first-visit bar behind.
    if (readStoredConsent()) setVisible(false)
  }

  if (!visible) return null

  // Full-width bar, as on the live site (origin/main): heading, explanation
  // and Reject All / Settings / Accept All, with Settings opening in the same
  // stretched card.
  return (
    <div
      role={settingsOpen ? 'dialog' : 'region'}
      aria-label={settingsOpen ? undefined : 'Cookie consent'}
      aria-labelledby={settingsOpen ? 'cookie-settings-title' : undefined}
      data-cookie-banner=""
      className="fixed inset-x-0 bottom-0 z-50 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:p-4"
    >
      <div className="mx-auto max-h-[80vh] max-w-[1280px] overflow-y-auto rounded-2xl border border-white/10 bg-black/85 p-5 text-white shadow-xl backdrop-blur-xl md:p-6">
        {!settingsOpen ? (
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="font-heading">
                We use cookies to enhance your experience
              </p>
              <p className="mt-1 max-w-2xl text-sm text-white/70">
                We use essential cookies to run this site and, with your
                consent, analytics cookies to understand how it is used and
                improve it. We don&rsquo;t use advertising cookies. Choose
                &ldquo;Accept All&rdquo; to allow analytics, &ldquo;Reject
                All&rdquo; to keep to essentials, or change your choice any time
                in Settings.{' '}
                <a
                  href={POLICY_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="text-brand-blue hover:underline"
                >
                  Learn more
                </a>
              </p>
            </div>
            <div className="flex shrink-0 flex-col gap-2 sm:flex-row sm:flex-wrap">
              <button
                onClick={() => save({ analytics: false })}
                className={outlineButton}
              >
                Reject All
              </button>
              <button
                onClick={() => setSettingsOpen(true)}
                className={outlineButton}
              >
                Settings
              </button>
              <button
                onClick={() => save({ analytics: true })}
                className={gradientButton}
              >
                Accept All
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="flex items-center justify-between">
              <p id="cookie-settings-title" className="font-heading">
                Cookie Settings
              </p>
              <button
                onClick={closeSettings}
                aria-label="Close cookie settings"
                className="h-8 w-8 rounded-full text-xl leading-none text-white/60 hover:text-white"
              >
                ×
              </button>
            </div>
            <div className="mt-4 flex flex-col gap-4">
              <SettingRow
                title="Essential Cookies"
                body="These are necessary for the website to function and cannot be switched off. They are only set in response to actions you take, such as setting your privacy preferences or filling in forms."
                checked
                disabled
              />
              <SettingRow
                title="Analytics Cookies"
                body="These let us count visits and traffic sources (Google Analytics) so we can measure and improve the site. They show us which pages are most and least popular and how visitors move around. Off unless you switch them on."
                checked={consent.analytics}
                onChange={(v) => setConsent({ ...consent, analytics: v })}
              />
            </div>
            <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:items-center sm:justify-between">
              <a
                href={POLICY_URL}
                target="_blank"
                rel="noreferrer"
                className="text-brand-blue text-sm hover:underline"
              >
                Read our Cookie Policy
              </a>
              <div className="flex justify-end gap-2">
                <button onClick={closeSettings} className={outlineButton}>
                  Cancel
                </button>
                <button onClick={() => save(consent)} className={gradientButton}>
                  Save Settings
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function SettingRow({
  title,
  body,
  checked,
  disabled,
  onChange,
}: {
  title: string
  body: string
  checked: boolean
  disabled?: boolean
  onChange?: (value: boolean) => void
}) {
  return (
    <label className="flex items-start gap-4">
      <input
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange?.(e.target.checked)}
        className="accent-brand-blue mt-1 h-4 w-4"
      />
      <span>
        <span className="block text-sm">{title}</span>
        <span className="block text-xs text-white/60">{body}</span>
      </span>
    </label>
  )
}
