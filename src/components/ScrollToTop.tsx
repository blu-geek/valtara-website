import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// Resets scroll on route change, except when the URL carries a hash
// (e.g. /#contact) — then it scrolls to that section instead, so in-page
// anchor links still work correctly after landing from a non-home route.
export function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1))
      if (el) {
        el.scrollIntoView()
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

  return null
}
