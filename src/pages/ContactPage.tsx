import { useEffect, useState, useSyncExternalStore, type FormEvent } from 'react'
import { Container } from '../components/Container'
import { Button } from '../components/Button'
import { useMeta } from '../hooks/useMeta'
import { PRIVATE_AI_TOPIC } from '../data/privateAi'

// /contact: replaces the GoHighLevel "Engagement form" (faq.valtara.ai/contact)
// that went away with the GHL account (2026-12-12). Posts to /api/lead, which
// stores the lead in Supabase (`leads`, source "contact") and emails the team.
// Same table as leads captured by Valt, the chat assistant.

// value is what lands in leads.topic. Private AI leads are tagged with the
// slug PRIVATE_AI_TOPIC ("private-ai") so they can be filtered; /contact?topic=
// private-ai (the Private AI page CTA) preselects it.
const topics: { value: string; label: string }[] = [
  ...[
    'Pricing / project estimate',
    'AI readiness / Diagnostic',
    'Pilot build',
  ].map((t) => ({ value: t, label: t })),
  { value: PRIVATE_AI_TOPIC, label: 'Valtify (private AI on your own hardware)' },
  ...[
    'Product demo or walkthrough',
    'Custom build request',
    'Partnership',
    'Other',
  ].map((t) => ({ value: t, label: t })),
]

const noopSubscribe = () => () => {}
function topicFromQuery() {
  const t = new URLSearchParams(window.location.search).get('topic') ?? ''
  return topics.some((o) => o.value === t) ? t : ''
}

const budgets = [
  'Under $5k',
  '$5k – $15k',
  '$15k – $50k',
  '$50k+',
  'Not sure yet',
]
const timelines = [
  'As soon as possible',
  '1 – 3 months',
  '3 – 6 months',
  'Just exploring',
]

// Francis's Cal.com booking page (also used by Valt and fo.valtara.ai). After
// the form is sent, the calendar opens inline with their details filled in, so
// the request flows straight into a booked call.
const CAL_LINK = 'meet-fo/welcome'

function calUrl(
  p: { name: string; email: string; notes: string },
  embed: boolean,
) {
  const q = new URLSearchParams({
    name: p.name,
    email: p.email,
    notes: p.notes,
  })
  if (embed) {
    q.set('embed', 'true')
    q.set('theme', 'dark')
    q.set('layout', 'month_view')
  }
  return `https://cal.com/${CAL_LINK}?${q.toString()}`
}

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/
const MESSAGE_MAX = 1500

type Status = 'idle' | 'sending' | 'sent' | 'error'

const fieldClass =
  'mt-2 w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-base text-white placeholder:text-white/35 outline-none transition-colors focus:border-brand-blue focus:bg-white/10 aria-[invalid=true]:border-red-400'

export function ContactPage() {
  useMeta({
    title: 'Contact | Valtara AI',
    description:
      'Tell Valtara AI what you want to build or fix. Share the workflow, product idea or question, and the team will come back with a clear next step.',
    canonicalPath: '/contact',
  })

  const [status, setStatus] = useState<Status>('idle')
  // Set when api/lead.js confirms the acknowledgement email went out.
  const [ackEmail, setAckEmail] = useState<string | null>(null)
  const [errors, setErrors] = useState<Record<string, boolean>>({})
  const [booking, setBooking] = useState<{
    name: string
    email: string
    notes: string
  } | null>(null)
  const [booked, setBooked] = useState(false)
  // Preselected topic from ?topic=, read after hydration so the prerendered
  // HTML (no topic) still matches.
  const presetTopic = useSyncExternalStore(noopSubscribe, topicFromQuery, () => '')

  // Cal.com frames post booking events to the parent window.
  useEffect(() => {
    if (!booking) return
    function onMessage(e: MessageEvent) {
      if (!/^https:\/\/([\w-]+\.)?cal\.com$/.test(e.origin)) return
      const d = (e.data ?? {}) as { type?: unknown; data?: { type?: unknown } }
      const t = d.type ?? d.data?.type
      if (typeof t === 'string' && /bookingSuccessful/.test(t)) setBooked(true)
    }
    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
  }, [booking])

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const value = (k: string) => String(data.get(k) ?? '').trim()
    const lead = {
      name: value('name'),
      email: value('email'),
      org: value('org'),
      phone: value('phone'),
      topic: value('topic'),
      message: value('message').slice(0, MESSAGE_MAX),
      budget: value('budget'),
      timeline: value('timeline'),
      consent: data.get('consent') === 'on',
      website: value('website'),
      source: 'contact',
      site: 'valtara',
    }
    const nextErrors = {
      name: !lead.name,
      email: !EMAIL_RE.test(lead.email),
      topic: !lead.topic,
      consent: !lead.consent,
    }
    setErrors(nextErrors)
    if (Object.values(nextErrors).some(Boolean)) {
      const first = form.querySelector<HTMLElement>('[aria-invalid="true"]')
      first?.focus()
      return
    }

    setStatus('sending')
    try {
      const r = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(lead),
      })
      if (!r.ok) throw new Error(String(r.status))
      const res = (await r.json().catch(() => ({}))) as { ack?: boolean }
      setAckEmail(res.ack ? lead.email : null)
      setBooking({
        name: lead.name,
        email: lead.email,
        notes: [
          lead.topic === PRIVATE_AI_TOPIC ? 'Valtify' : lead.topic,
          lead.message.slice(0, 300),
          lead.budget && `Budget: ${lead.budget}`,
          lead.timeline && `Timeline: ${lead.timeline}`,
          lead.org,
        ]
          .filter(Boolean)
          .join(' | '),
      })
      setStatus('sent')
      if (typeof window.gtag === 'function') {
        window.gtag('event', 'lead_submit', {
          lead_source: 'contact',
          topic: lead.topic,
        })
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <section className="relative overflow-hidden bg-black py-28 text-white md:py-36">
      <div
        aria-hidden="true"
        className="bg-accent-purple/25 pointer-events-none absolute -top-32 -right-32 h-96 w-96 rounded-full blur-3xl"
      />
      <div
        aria-hidden="true"
        className="bg-brand-blue/20 pointer-events-none absolute -bottom-32 -left-32 h-96 w-96 rounded-full blur-3xl"
      />
      <Container className="relative">
        <div className="max-w-3xl">
          <p className="text-brand-blue text-sm tracking-wide uppercase">
            Get in Touch
          </p>
          <h1 className="mt-4 text-[40px] leading-[44px] sm:text-[45.28px] sm:leading-[47.09px]">
            Tell Us What You Want to Build
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-white/70">
            Bring the workflow, product idea or question you have in mind. We
            scope it against our Think · Build · Ship process and come back with
            a clear next step: build, advise, or neither.
          </p>

          {status === 'sent' && booking ? (
            <div
              role="status"
              className="mt-12 rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-8"
            >
              {booked ? (
                <>
                  <h2 className="text-2xl">You&rsquo;re booked.</h2>
                  <p className="mt-3 text-white/70">
                    Check your email for the confirmation and meeting details.
                    We&rsquo;ll come prepared with your project notes.
                  </p>
                </>
              ) : (
                <>
                  <h2 className="text-2xl">Thank you. We have your details.</h2>
                  <p className="mt-3 text-white/70">
                    {ackEmail && (
                      <>
                        We&rsquo;ve sent a confirmation to{' '}
                        <span className="text-white">{ackEmail}</span>.{' '}
                      </>
                    )}
                    Next step: pick a time below to walk through your project
                    with us. Your details are already filled in.
                  </p>
                  <iframe
                    title="Book a call with Valtara AI"
                    src={calUrl(booking, true)}
                    className="mt-6 h-[640px] w-full rounded-xl border border-white/10 bg-black"
                  />
                  <p className="mt-3 text-sm text-white/50">
                    Calendar not loading?{' '}
                    <a
                      href={calUrl(booking, false)}
                      target="_blank"
                      rel="noreferrer"
                      className="text-brand-blue hover:underline"
                    >
                      Open it in a new tab
                    </a>
                    .
                  </p>
                </>
              )}
            </div>
          ) : (
            <form
              noValidate
              onSubmit={onSubmit}
              className="mt-12 grid gap-6 sm:grid-cols-2"
            >
              <label className="block text-sm text-white/80">
                Name *
                <input
                  name="name"
                  autoComplete="name"
                  maxLength={120}
                  aria-invalid={errors.name || undefined}
                  className={fieldClass}
                />
              </label>
              <label className="block text-sm text-white/80">
                Work email *
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  maxLength={200}
                  aria-invalid={errors.email || undefined}
                  className={fieldClass}
                />
              </label>
              <label className="block text-sm text-white/80">
                Company
                <input
                  name="org"
                  autoComplete="organization"
                  maxLength={160}
                  className={fieldClass}
                />
              </label>
              <label className="block text-sm text-white/80">
                Phone
                <input
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  maxLength={40}
                  className={fieldClass}
                />
              </label>
              <label className="block text-sm text-white/80 sm:col-span-2">
                What can we help with? *
                <select
                  key={presetTopic}
                  name="topic"
                  defaultValue={presetTopic}
                  aria-invalid={errors.topic || undefined}
                  className={`${fieldClass} appearance-none`}
                >
                  <option value="" disabled className="text-black">
                    Choose a topic
                  </option>
                  {topics.map((t) => (
                    <option key={t.value} value={t.value} className="text-black">
                      {t.label}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block text-sm text-white/80">
                Budget
                <select
                  name="budget"
                  defaultValue=""
                  className={`${fieldClass} appearance-none`}
                >
                  <option value="" className="text-black">
                    Not sure / prefer not to say
                  </option>
                  {budgets.map((b) => (
                    <option key={b} value={b} className="text-black">
                      {b}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block text-sm text-white/80">
                Timeline
                <select
                  name="timeline"
                  defaultValue=""
                  className={`${fieldClass} appearance-none`}
                >
                  <option value="" className="text-black">
                    Not sure yet
                  </option>
                  {timelines.map((t) => (
                    <option key={t} value={t} className="text-black">
                      {t}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block text-sm text-white/80 sm:col-span-2">
                Project details
                <textarea
                  name="message"
                  rows={5}
                  maxLength={MESSAGE_MAX}
                  placeholder="What you want to build or automate, and what success looks like."
                  className={`${fieldClass} resize-y`}
                />
              </label>
              {/* Honeypot: hidden from people, filled by bots. */}
              <input
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="absolute -left-[9999px] h-px w-px opacity-0"
              />
              <label className="flex items-start gap-3 text-sm text-white/70 sm:col-span-2">
                <input
                  name="consent"
                  type="checkbox"
                  aria-invalid={errors.consent || undefined}
                  className="accent-brand-blue mt-1 h-4 w-4 shrink-0"
                />
                <span>
                  I agree that Valtara AI may contact me about this request,
                  as described in the{' '}
                  <a href="/legal/privacy" className="text-brand-blue hover:underline">
                    Privacy Policy
                  </a>
                  . *
                </span>
              </label>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-5 text-sm leading-relaxed text-white/60 sm:col-span-2">
                <p className="text-brand-blue text-xs tracking-wide uppercase">
                  How your data is handled
                </p>
                <p className="mt-2">
                  Your message goes to the Valtara AI team only. We store it
                  securely and encrypt it in transit. Service providers that
                  process it do so on our behalf, under their own
                  confidentiality terms. We don&rsquo;t sell your information or
                  use it to train AI models, and we delete it on request.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
                <Button
                  type="submit"
                  variant="primary"
                  disabled={status === 'sending'}
                >
                  {status === 'sending' ? 'Sending…' : 'Send Message'}
                </Button>
                {status === 'error' && (
                  <p role="alert" className="text-sm text-red-300">
                    That didn&rsquo;t go through. Please try again, or email{' '}
                    <a href="mailto:info@valtara.ai" className="underline">
                      info@valtara.ai
                    </a>
                    .
                  </p>
                )}
              </div>
            </form>
          )}

          <p className="mt-12 text-sm text-white/50">
            Prefer email or phone?{' '}
            <a
              href="mailto:info@valtara.ai"
              className="text-brand-blue hover:underline"
            >
              info@valtara.ai
            </a>{' '}
            ·{' '}
            <a
              href="tel:+13069000830"
              className="text-brand-blue hover:underline"
            >
              +1 (306) 900-0830
            </a>{' '}
            (weekdays, 8am – 5pm)
          </p>
        </div>
      </Container>
    </section>
  )
}
