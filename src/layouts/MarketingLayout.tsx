import { Outlet } from 'react-router-dom'
import { Nav } from '../components/Nav'
import { Footer } from '../sections/Footer'
import { CookieConsentBanner } from '../components/CookieConsentBanner'

export function MarketingLayout() {
  return (
    <>
      <Nav />
      <main>
        <Outlet />
      </main>
      <Footer />
      <CookieConsentBanner />
    </>
  )
}
