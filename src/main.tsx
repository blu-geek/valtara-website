import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

const container = document.getElementById('root')!
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// scripts/prerender.mjs renders public routes to static HTML at build time
// and stamps the route on the container (data-ssr-route). Hydrate only when
// that markup was rendered for the URL actually being viewed. Anything else
// (the /suites/* prototypes, unknown URLs, a host serving another route's
// file as an SPA fallback) gets a clean client render instead.
const normalize = (path: string) => path.replace(/\/+$/, '') || '/'
const ssrRoute = container.dataset.ssrRoute

if (
  container.hasChildNodes() &&
  ssrRoute &&
  normalize(ssrRoute) === normalize(window.location.pathname)
) {
  hydrateRoot(container, app)
} else {
  container.replaceChildren()
  createRoot(container).render(app)
}
