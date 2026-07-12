import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ScrollToTop } from './components/ScrollToTop'
import { MarketingLayout } from './layouts/MarketingLayout'
import { PrototypeLayout } from './layouts/PrototypeLayout'
import { HomePage } from './pages/HomePage'
import { NotFoundPage } from './pages/NotFoundPage'
import { InsightsPrototype } from './prototypes/insights/InsightsPrototype'
import { PmPrototype } from './prototypes/pm/PmPrototype'
import { HospitalityPrototype } from './prototypes/hospitality/HospitalityPrototype'

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route element={<MarketingLayout />}>
          <Route index element={<HomePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
        <Route path="suites" element={<PrototypeLayout />}>
          <Route path="insights" element={<InsightsPrototype />} />
          <Route path="pm" element={<PmPrototype />} />
          <Route path="hospitality" element={<HospitalityPrototype />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
