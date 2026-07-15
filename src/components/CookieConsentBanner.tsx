import { useState } from 'react'

const STORAGE_KEY = 'valtara-cookie-consent'

interface Consent {
  analytics: boolean
  marketing: boolean
}

// Copy per audit/site-audit.md — "Cookie banner" section. Consent choice is
// stored in localStorage; no trackers are wired yet, so this records the
// visitor's preference for when analytics/marketing scripts are added.
export function CookieConsentBanner() {
  const [visible, setVisible] = useState(
    () => !localStorage.getItem(STORAGE_KEY),
  )
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [consent, setConsent] = useState<Consent>({
    analytics: true,
    marketing: true,
  })

  function save(choice: Consent) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(choice))
    window.dispatchEvent(
      new CustomEvent('valtara-consent-updated', { detail: choice }),
    )
    setVisible(false)
    setSettingsOpen(false)
  }

  if (!visible) return null

  return (
    <div className="fixed inset-x-0 bottom-48 z-50 p-4 md:bottom-0">
      <div className="mx-auto max-w-[1280px] rounded-2xl border border-white/10 bg-black/85 p-6 text-white shadow-xl backdrop-blur-xl">
        {!settingsOpen ? (
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="font-heading">
                We use cookies to enhance your experience
              </p>
              <p className="mt-1 max-w-2xl text-sm text-white/70">
                We use cookies and similar technologies to help personalize
                content, tailor and measure ads, and provide a better
                experience. By clicking "Accept All", you consent to our use of
                cookies.{' '}
                <a
                  href="https://legal.valtara.ai/cookies-policy"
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
                onClick={() => save({ analytics: false, marketing: false })}
                className="rounded-full border border-white/30 px-5 py-2.5 text-sm transition-colors hover:bg-white/10"
              >
                Reject All
              </button>
              <button
                onClick={() => setSettingsOpen(true)}
                className="rounded-full border border-white/30 px-5 py-2.5 text-sm transition-colors hover:bg-white/10"
              >
                Settings
              </button>
              <button
                onClick={() => save({ analytics: true, marketing: true })}
                className="rounded-full bg-gradient-to-r from-brand-blue to-accent-purple px-5 py-2.5 text-sm text-white ring-1 ring-white/25 shadow-[0_0_18px_-4px_rgba(124,77,255,0.6),0_0_12px_-4px_rgba(56,152,236,0.5)] transition-all hover:shadow-[0_0_28px_-4px_rgba(124,77,255,0.8),0_0_20px_-4px_rgba(56,152,236,0.65)] hover:ring-white/40"
              >
                Accept All
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="flex items-center justify-between">
              <p className="font-heading">Cookie Settings</p>
              <button
                onClick={() => setSettingsOpen(false)}
                aria-label="Close cookie settings"
                className="text-white/60 hover:text-white"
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
                body="These cookies may be set through our site by our advertising partners. They may be used by those companies to build a profile of your interests and show you relevant adverts on other sites."
                checked={consent.marketing}
                onChange={(v) => setConsent({ ...consent, marketing: v })}
              />
            </div>
            <div className="mt-6 flex justify-end gap-2">
              <button
                onClick={() => setSettingsOpen(false)}
                className="rounded-full border border-white/30 px-5 py-2.5 text-sm transition-colors hover:bg-white/10"
              >
                Cancel
              </button>
              <button
                onClick={() => save(consent)}
                className="rounded-full bg-gradient-to-r from-brand-blue to-accent-purple px-5 py-2.5 text-sm text-white ring-1 ring-white/25 shadow-[0_0_18px_-4px_rgba(124,77,255,0.6),0_0_12px_-4px_rgba(56,152,236,0.5)] transition-all hover:shadow-[0_0_28px_-4px_rgba(124,77,255,0.8),0_0_20px_-4px_rgba(56,152,236,0.65)] hover:ring-white/40"
              >
                Save Settings
              </button>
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
