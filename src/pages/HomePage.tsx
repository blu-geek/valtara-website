import { useMeta } from '../hooks/useMeta'
import { Hero } from '../sections/Hero'
import { Services } from '../sections/Services'
import { EntryOffers } from '../sections/EntryOffers'
import { FlagshipProducts } from '../sections/FlagshipProducts'
import { EnterpriseAnalytics } from '../sections/EnterpriseAnalytics'
import { ProductSuites } from '../sections/ProductSuites'
import { CaseStudiesTeaser } from '../sections/CaseStudiesTeaser'
import { Testimonials } from '../sections/Testimonials'
import { Faq } from '../sections/Faq'
import { Contact } from '../sections/Contact'

export function HomePage() {
  useMeta({
    // Must match the '/' entry in scripts/prerender.mjs, or hydration
    // replaces the crawler-facing title with a different one.
    title: 'Valtara AI | Governed AI for Businesses, from Readiness to Production',
    description:
      'Governed AI for businesses, from readiness to production. Start with a two-week readiness diagnostic, prove value in a 30-day pilot, scale human-in-the-loop.',
    canonicalPath: '/',
  })

  return (
    <>
      <Hero />
      <Services />
      <EntryOffers />
      <FlagshipProducts />
      <CaseStudiesTeaser />
      <ProductSuites />
      <EnterpriseAnalytics />
      <Testimonials />
      <Faq />
      <Contact />
    </>
  )
}
