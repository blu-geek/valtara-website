import { Outlet } from 'react-router-dom'
import { Nav } from '../components/Nav'
import { Footer } from '../sections/Footer'
import { CookieConsentBanner } from '../components/CookieConsentBanner'
import { ThirdPartyScripts } from '../components/ThirdPartyScripts'
import { ClientOnly } from '../components/ClientOnly'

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
      </ClientOnly>
    </>
  )
}
