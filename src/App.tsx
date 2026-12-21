import { Suspense, lazy } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ScrollToTop } from './components/ScrollToTop'
import { MarketingLayout } from './layouts/MarketingLayout'
import { PrototypeLayout } from './layouts/PrototypeLayout'
import { HomePage } from './pages/HomePage'
import { SolutionPage } from './pages/SolutionPage'
import { ProductLandingPage } from './pages/ProductLandingPage'
import { DemosPage } from './pages/DemosPage'
import { CaseStudyPage } from './pages/CaseStudyPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { SampleBriefPage } from './pages/SampleBriefPage'
import { ContactPage } from './pages/ContactPage'
import { PrivateAiPage } from './pages/PrivateAiPage'
import { LegalIndexPage, LegalPage } from './pages/LegalPage'
import { FaqPage } from './pages/FaqPage'

// Code-split the 3 product prototypes — each pulls in its own chart/dnd-kit
// code, none of which the marketing homepage (the page most visitors and
// crawlers land on) needs to download up front.
const InsightsPrototype = lazy(() =>
  import('./prototypes/insights/InsightsPrototype').then((m) => ({
    default: m.InsightsPrototype,
  })),
)
const PmPrototype = lazy(() =>
  import('./prototypes/pm/PmPrototype').then((m) => ({ default: m.PmPrototype })),
)
const HospitalityPrototype = lazy(() =>
  import('./prototypes/hospitality/HospitalityPrototype').then((m) => ({
    default: m.HospitalityPrototype,
  })),
)

// Insights pages are split out too: they carry the article data
// (src/data/insights.json), which the homepage bundle doesn't need.
const InsightsIndexPage = lazy(() =>
  import('./pages/InsightsIndexPage').then((m) => ({
    default: m.InsightsIndexPage,
  })),
)
const InsightArticlePage = lazy(() =>
  import('./pages/InsightArticlePage').then((m) => ({
    default: m.InsightArticlePage,
  })),
)

function PrototypeFallback() {
  return (
    <div className="flex min-h-[100vh] items-center justify-center text-black/40 supports-[min-height:100svh]:min-h-svh">
      Loading…
    </div>
  )
}

// The route tree, without a router. App wraps it in BrowserRouter for the
// client; src/entry-server.tsx wraps it in StaticRouter so the same tree is
// rendered to static HTML at build time (see scripts/prerender.mjs).
export function AppRoutes() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<MarketingLayout />}>
          <Route index element={<HomePage />} />
          <Route path="solutions/private-ai" element={<PrivateAiPage />} />
          <Route path="solutions/:slug" element={<SolutionPage />} />
          <Route path="products/:slug" element={<ProductLandingPage />} />
          <Route path="demos" element={<DemosPage />} />
          <Route path="case-studies/:slug" element={<CaseStudyPage />} />
          <Route path="sample-readiness-brief" element={<SampleBriefPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="faq" element={<FaqPage />} />
          <Route path="legal" element={<LegalIndexPage />} />
          <Route path="legal/:slug" element={<LegalPage />} />
          <Route
            path="insights"
            element={
              <Suspense fallback={<PrototypeFallback />}>
                <InsightsIndexPage />
              </Suspense>
            }
          />
          <Route
            path="insights/:slug"
            element={
              <Suspense fallback={<PrototypeFallback />}>
                <InsightArticlePage />
              </Suspense>
            }
          />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
        <Route path="suites" element={<PrototypeLayout />}>
          <Route
            path="insights"
            element={
              <Suspense fallback={<PrototypeFallback />}>
                <InsightsPrototype />
              </Suspense>
            }
          />
          <Route
            path="pm"
            element={
              <Suspense fallback={<PrototypeFallback />}>
                <PmPrototype />
              </Suspense>
            }
          />
          <Route
            path="hospitality"
            element={
              <Suspense fallback={<PrototypeFallback />}>
                <HospitalityPrototype />
              </Suspense>
            }
          />
        </Route>
      </Routes>
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}

export default App
