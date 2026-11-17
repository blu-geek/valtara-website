import { Outlet } from 'react-router-dom'
import { Nav } from '../components/Nav'
import { Footer } from '../sections/Footer'
import { CookieConsentBanner } from '../components/CookieConsentBanner'
import { ThirdPartyScripts } from '../components/ThirdPartyScripts'
import { ClientOnly } from '../components/ClientOnly'
import { ConversionTracking } from '../components/ConversionTracking'
import { Analytics } from '@vercel/analytics/react'
import { vercelAnalyticsEnabled } from '../data/analyticsFlags'

export function MarketingLayout() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-gradient-to-r focus:from-brand-blue focus:to-accent-purple focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main-content">
        <Outlet />
      </main>
      <Footer />
      {/* Browser-only: the banner reads localStorage and the scripts inject
          third-party tags, so neither is part of the build-time HTML. */}
      <ClientOnly>
        <CookieConsentBanner />
        <ThirdPartyScripts />
        {/* GA4 conversion + AI-referral events (consent-gated, additive). */}
        <ConversionTracking />
        {/* Vercel Web Analytics: cookieless page views, independent of GA.
            Off until VITE_VERCEL_ANALYTICS=true is set in Vercel (after
            enabling Web Analytics there), so the script never 404s. */}
        {vercelAnalyticsEnabled && <Analytics />}
      </ClientOnly>
    </>
  )
}
