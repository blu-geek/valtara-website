import { Nav } from './components/Nav'
import { Hero } from './sections/Hero'
import { InnovativeSolutions } from './sections/InnovativeSolutions'
import { EnterpriseAnalytics } from './sections/EnterpriseAnalytics'
import { ProductSuites } from './sections/ProductSuites'
import { BlogTeaser } from './sections/BlogTeaser'
import { WhyWeDiffer } from './sections/WhyWeDiffer'
import { FeatureGrid } from './sections/FeatureGrid'
import { Testimonial } from './sections/Testimonial'
import { CtaBlock } from './sections/CtaBlock'
import { Faq } from './sections/Faq'
import { Contact } from './sections/Contact'

function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <InnovativeSolutions />
        <EnterpriseAnalytics />
        <ProductSuites />
        <BlogTeaser />
        <WhyWeDiffer />
        <FeatureGrid />
        <Testimonial />
        <CtaBlock />
        <Faq />
        <Contact />
      </main>
    </>
  )
}

export default App