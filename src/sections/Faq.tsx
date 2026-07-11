import { Container } from '../components/Container'
import { Button } from '../components/Button'

// Slim FAQ block: a dedicated FAQ page already exists at faq.valtara.ai,
// so the homepage carries the audit's "Grow Smarter with AI" intro and
// links out instead of duplicating the accordion content.
export function Faq() {
  return (
    <section id="faqs" className="bg-surface py-32">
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
        <div className="mt-10 flex justify-center">
          <Button
            href="https://faq.valtara.ai"
            target="_blank"
            rel="noreferrer"
            variant="primary"
          >
            Visit our FAQs
          </Button>
        </div>
      </Container>
    </section>
  )
}
