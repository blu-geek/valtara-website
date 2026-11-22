# Analytics setup: what's in the code, what Francis switches on

*Branch `refresh/integrated-2` · 2026-11-17*

**Summary:** Three additions. None of them changes the existing Google Analytics setup: the measurement ID (G-L6VLE6FVH2), the `config` call, page views and consent gating are byte-for-byte the same. GA receives new events only from visitors who accepted analytics cookies. Vercel Web Analytics is separate from GA, cookieless, and stays **off** until you switch it on.

## 1. Conversion events (GA4, consent-gated)
`src/components/ConversionTracking.tsx`: one click listener, no edits to the GA loader.

| Event | Fires when someone clicks | Example `location` |
|---|---|---|
| `start_diagnostic_click` | Any link to the Start Here offers (`/#start-here`) | `hero`, `nav` |
| `intake_click` | Any link to enablement.valtara.ai | `start-here-diagnostic`, `footer` |
| `executive_intake_click` | Any link to csuite / founders / entrepreneurs.valtara.ai (edition in `link_url`) | `start-here-executive-portfolio` |
| `executive_portfolio_click` | Nav or footer link to `/#start-here-leaders` | `nav`, `footer` |
| `book_call_click` | Any Calendly link | `hero`, `nav`, `contact` |
| `email_click` / `phone_click` | mailto / tel links | `contact`, `footer` |
| `request_build_click` | "Request a Build" (faq.valtara.ai/contact) | `ai-suites` |

Every event carries `location`, `link_text`, `link_url` and `hero_variant` (currently `governed`). `hero_variant` is what lets you compare hero options A, B and C later. Product and demo outbound links aren't duplicated: GA4's built-in outbound-click tracking already covers them.

## 2. AI-assistant referrals (GA4, consent-gated)
The `ai_referral` event fires once per session when a visitor arrives from ChatGPT, Perplexity, Claude, Gemini, Copilot, DeepSeek, You.com, Poe, Meta AI or Grok. Detection uses the referrer or `utm_source`; ChatGPT, for example, adds `utm_source=chatgpt.com`. Params: `ai_source` and `landing_page`. If the visitor accepts cookies after landing, the event is still sent.

## 3. Vercel Web Analytics (cookieless, off by default)
The `@vercel/analytics` 1.6.1 package is already in the build and covers both marketing and prototype pages. It counts every visitor, including those who reject cookies, without cookies or personal data. Its Referrers panel also shows AI-assistant traffic. It stays off until the switch below is set, so the site never requests a script that doesn't exist yet.

## Francis: switch-on checklist (about 10 minutes)
**Vercel**
1. Project → **Analytics** → **Enable** Web Analytics. The Hobby plan includes a free monthly allowance.
2. Project → Settings → **Environment Variables** → add `VITE_VERCEL_ANALYTICS` = `true` for **Production** and **Preview**.
3. Redeploy, or deploy the branch. Page views appear in the Analytics tab within minutes.

**Google Analytics (optional, additive, recommended).** Nothing here edits existing settings.
4. Admin → Data display → **Custom definitions** → create **event-scoped** custom dimensions for `location`, `hero_variant`, `ai_source` and `landing_page`. Without these the events still record, but the params aren't visible in standard reports.
5. Admin → Data display → **Key events** → mark `intake_click`, `executive_intake_click` and `book_call_click` as key events once they've appeared at least once.
6. Admin → Data display → **Channel groups** → **create a new custom channel group**. Copy the default group; don't edit it. Add a channel "AI assistants" above Referral with the condition *Source matches regex*:
   `chatgpt|openai|perplexity|claude\.ai|gemini\.google|copilot\.microsoft|deepseek|you\.com|poe\.com|meta\.ai|grok`
   This only reclassifies traffic in reports, applies to past data too, and leaves the default channel group untouched.
7. Check it: open GA **Realtime** (or DebugView), accept cookies on the preview, then click "Start with a Readiness Diagnostic". `start_diagnostic_click` should appear.

## What was verified (local preview, Google requests blocked so no test data reached the real property)
- Fresh visit and rejected visit: gtag is never defined, nothing goes to Google, and no cookies are set.
- Accepted visit: GA boots with exactly `js` + `config G-L6VLE6FVH2`, the same as before. No extra hits on load.
- All six click events fire once each with the right `location` and `hero_variant`.
- `ai_referral` fires for chatgpt.com (referrer), perplexity (utm) and claude.ai (late consent, mobile). It fires once per session and not for google.com.
- Vercel Analytics: loads on marketing and prototype pages when the switch is on, and is absent from the bundle when it's off.
- Mobile sweep after these changes: 84/84 checks pass. Layout shift on the prototype pages is fixed (0.000 across 50 loads).
