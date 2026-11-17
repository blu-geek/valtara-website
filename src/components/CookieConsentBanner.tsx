import { useEffect, useState } from 'react'
import {
  NO_CONSENT,
  OPEN_SETTINGS_EVENT,
  STORAGE_KEY,
  readStoredConsent,
  type Consent,
} from './cookieConsent'

const POLICY_URL = 'https://legal.valtara.ai/cookies-policy'

// Accept and Reject share one style on purpose: consent guidance (GDPR /
// ePrivacy regulators, Quebec Law 25, PIPEDA meaningful-consent guidelines)
// expects refusing to be as easy and as prominent as accepting.
const choiceButton =
  'inline-flex h-9 items-center justify-center rounded-full bg-white/10 px-4 text-sm text-white ring-1 ring-white/30 transition-colors hover:bg-white/20 hover:ring-white/50'

const primaryButton =
  'inline-flex h-9 items-center justify-center rounded-full bg-gradient-to-r from-brand-blue to-accent-purple px-5 text-sm text-white ring-1 ring-white/25 shadow-[0_0_18px_-4px_rgba(124,77,255,0.6),0_0_12px_-4px_rgba(56,152,236,0.5)] transition-all hover:shadow-[0_0_28px_-4px_rgba(124,77,255,0.8),0_0_20px_-4px_rgba(56,152,236,0.65)] hover:ring-white/40'

// Copy per audit/site-audit.md — "Cookie banner" section. Consent choice is
// stored in localStorage and broadcast via `valtara-consent-updated`, which
// ThirdPartyScripts listens for (GA4 needs analytics, the chat widget needs
// marketing).
//
// Layout: on phones it is a slim bar flush to the bottom edge (~56px), kept
// under the hero's 64px bottom offset so it never covers the H1 or the
// hero CTAs. From md up it is a compact card in the bottom-right
// corner (the desktop hero content sits bottom-left).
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
    // Withdrawal: GA4 and the chat widget can't be cleanly unloaded once
    // injected, so reload — ThirdPartyScripts then only loads what the new
    // choice allows.
    const withdrawn =
      (previous?.analytics && !choice.analytics) ||
      (previous?.marketing && !choice.marketing)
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

  if (settingsOpen) {
    return (
      <div
        role="dialog"
        aria-labelledby="cookie-settings-title"
        className="fixed inset-x-0 bottom-0 z-50 p-3 md:inset-x-auto md:right-4 md:bottom-4 md:w-[420px] md:p-0"
      >
        <div className="max-h-[80vh] overflow-y-auto rounded-2xl border border-white/10 bg-black/85 p-5 text-white shadow-xl backdrop-blur-xl">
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
              body="These cookies are necessary for the website to function and cannot be switched off. They are usually only set in response to actions made by you which amount to a request for services, such as setting your privacy preferences, logging in or filling in forms."
              checked
              disabled
            />
            <SettingRow
              title="Analytics Cookies"
              body="These cookies allow us to count visits and traffic sources so we can measure and improve the performance of our site. They help us to know which pages are the most and least popular and see how visitors move around the site."
              checked={consent.analytics}
              onChange={(v) => setConsent({ ...consent, analytics: v })}
            />
            <SettingRow
              title="Marketing Cookies"
              body="These cookies may be set through our site by our advertising and marketing partners, including the visitor-session tracking used by our live-chat assistant. They may be used to build a profile of your interests and show you relevant adverts on other sites."
              checked={consent.marketing}
              onChange={(v) => setConsent({ ...consent, marketing: v })}
            />
          </div>
          <p className="mt-4 text-xs text-white/60">
            <a
              href={POLICY_URL}
              target="_blank"
              rel="noreferrer"
              className="text-brand-blue hover:underline"
            >
              Read our cookie policy
            </a>
          </p>
          <div className="mt-4 flex justify-end gap-2">
            <button onClick={closeSettings} className={choiceButton}>
              Cancel
            </button>
            <button onClick={() => save(consent)} className={primaryButton}>
              Save Settings
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div
      role="region"
      aria-label="Cookie consent"
      data-cookie-banner=""
      className="fixed inset-x-0 bottom-0 z-50 md:inset-x-auto md:right-4 md:bottom-4 md:w-[380px]"
    >
      <div className="flex items-center gap-3 border-t border-white/10 bg-black/85 px-4 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] text-white shadow-xl backdrop-blur-xl md:flex-col md:items-stretch md:gap-4 md:rounded-2xl md:border md:p-5">
        <p className="min-w-0 flex-1 text-xs leading-4 text-white/75 md:text-sm md:leading-5">
          We use optional cookies
          <span className="hidden md:inline"> for analytics and marketing</span>
          .{' '}
          <button
            type="button"
            onClick={() => setSettingsOpen(true)}
            className="-mx-1 -my-3 inline-block px-1 py-3 text-white underline decoration-white/40 underline-offset-2 hover:decoration-white"
          >
            Settings
          </button>
          {' · '}
          <a
            href={POLICY_URL}
            target="_blank"
            rel="noreferrer"
            className="-mx-1 -my-3 inline-block px-1 py-3 text-brand-blue underline-offset-2 hover:underline"
          >
            Policy
          </a>
        </p>
        <div className="flex shrink-0 gap-2 md:justify-end">
          <button
            onClick={() => save({ analytics: false, marketing: false })}
            className={choiceButton}
          >
            Reject
          </button>
          <button
            onClick={() => save({ analytics: true, marketing: true })}
            className={choiceButton}
          >
            Accept
          </button>
        </div>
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
