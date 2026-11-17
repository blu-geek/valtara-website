import { useMeta } from '../hooks/useMeta'
import { Hero } from '../sections/Hero'
import { InnovativeSolutions } from '../sections/InnovativeSolutions'
import { Services } from '../sections/Services'
import { FlagshipProducts } from '../sections/FlagshipProducts'
import { Industries } from '../sections/Industries'
import { EnterpriseAnalytics } from '../sections/EnterpriseAnalytics'
import { ProductSuites } from '../sections/ProductSuites'
import { ThinkBuildShip } from '../sections/ThinkBuildShip'
import { WhyWeDiffer } from '../sections/WhyWeDiffer'
import { FeatureGrid } from '../sections/FeatureGrid'
import { Testimonial } from '../sections/Testimonial'
import { CaseStudiesTeaser } from '../sections/CaseStudiesTeaser'
import { EnablementTestimonial } from '../sections/EnablementTestimonial'
import { CtaBlock } from '../sections/CtaBlock'
import { Faq } from '../sections/Faq'
import { Contact } from '../sections/Contact'

export function HomePage() {
  useMeta({
    title: 'Valtara AI | Enterprise AI Solutions & Automation Platform',
    description:
      "Transform your business with Valtara's enterprise AI solutions. Streamline operations, enhance productivity, and drive growth with intelligent automation.",
    canonicalPath: '/',
  })

  return (
    <>
      <Hero />
      <InnovativeSolutions />
      <Services />
      <EnablementTestimonial />
      <FlagshipProducts />
      <CaseStudiesTeaser />
      <Industries />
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
