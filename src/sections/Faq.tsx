import { Container } from '../components/Container'
import { Button } from '../components/Button'
import { FaqAccordion } from '../components/FaqAccordion'
import { faqItems } from '../data/faq'

// 5 real answers shown directly on-page (better for SEO rich snippets and
// visitor trust than a bare link-out), with the full FAQ page still linked
// below for anything not covered here. FAQPage JSON-LD below is what
// actually produces the rich-snippet accordion in Google search results —
// the visible accordion alone doesn't.
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqItems.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
}

export function Faq() {
  return (
    <section id="faqs" className="bg-surface py-32">
      <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      <Container className="max-w-3xl text-center">
        <p className="text-brand-blue text-sm tracking-wide uppercase">
          Discover the future of AI
        </p>
        <h2 className="mt-4 text-[45.28px] leading-[47.09px]">
          Grow Smarter with AI
        </h2>
        <p className="mt-6 text-black/70">
          Explore how our AI solutions can revolutionize your operations,
          enhance productivity, and drive innovation.
        </p>
        <FaqAccordion />
        <div className="mt-10 flex justify-center">
          <Button
            href="https://faq.valtara.ai"
            target="_blank"
            rel="noreferrer"
            variant="primary"
          >
            See More FAQs
          </Button>
        </div>
      </Container>
    </section>
  )
}
