import { Hero } from '../sections/Hero'
import { InnovativeSolutions } from '../sections/InnovativeSolutions'
import { EnterpriseAnalytics } from '../sections/EnterpriseAnalytics'
import { ProductSuites } from '../sections/ProductSuites'
import { ThinkBuildShip } from '../sections/ThinkBuildShip'
import { WhyWeDiffer } from '../sections/WhyWeDiffer'
import { FeatureGrid } from '../sections/FeatureGrid'
import { Testimonial } from '../sections/Testimonial'
import { CtaBlock } from '../sections/CtaBlock'
import { Faq } from '../sections/Faq'
import { Contact } from '../sections/Contact'

export function HomePage() {
  return (
    <>
      <Hero />
      <InnovativeSolutions />
      <EnterpriseAnalytics />
      <ProductSuites />
      <ThinkBuildShip />
      <WhyWeDiffer />
      <FeatureGrid />
      <Testimonial />
      <CtaBlock />
      <Faq />
      <Contact />
    </>
  )
}
