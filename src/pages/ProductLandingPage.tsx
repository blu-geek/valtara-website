import { useParams } from 'react-router-dom'
import { InsightsLandingPage } from './InsightsLandingPage'
import { PmLandingPage } from './PmLandingPage'
import { HospitalityLandingPage } from './HospitalityLandingPage'
import { NotFoundPage } from './NotFoundPage'

// Each of the 3 in-site prototypes gets its own bespoke landing page (not a
// shared data-driven template) — they're deliberately visually distinct:
// Insights (purple, data/bento), PM Suite (blue, kanban/structured),
// Hospitality (lime, room-grid/tactile). This is just the slug router.
export function ProductLandingPage() {
  const { slug } = useParams()

  if (slug === 'insights') return <InsightsLandingPage />
  if (slug === 'pm') return <PmLandingPage />
  if (slug === 'hospitality') return <HospitalityLandingPage />
  return <NotFoundPage />
}
