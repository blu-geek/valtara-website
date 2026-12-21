import { Container } from '../components/Container'
import { Button } from '../components/Button'
import { FaqAccordion } from '../components/FaqAccordion'
import { JsonLd } from '../components/JsonLd'
import { useMeta } from '../hooks/useMeta'
import { faqGroups, privateAiFaqItems } from '../data/faq'
import { PRIVATE_AI_NAME } from '../data/privateAi'

// /faq: replaces the GHL-hosted faq.valtara.ai (see faqGroups in
// src/data/faq.ts). Every answer is in the static HTML (FaqAccordion renders
// closed answers as hidden), and FAQPage JSON-LD carries the same text.

const groups = [
  ...faqGroups,
  { id: 'valtify', heading: PRIVATE_AI_NAME, items: privateAiFaqItems },
]

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: groups.flatMap((g) =>
    g.items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  ),
}

export function FaqPage() {
  useMeta({
    title: 'FAQ | Valtara AI',
    description:
      'Answers on how Valtara AI works: engagements, integrations, data protection, responsible AI and Valtify.',
    canonicalPath: '/faq',
  })

  return (
    <>
      <JsonLd data={faqSchema} />
      <section className="py-32">
        <Container>
          <header className="mx-auto max-w-2xl text-center">
            <p className="text-brand-blue text-sm tracking-wide uppercase">FAQ</p>
            <h1 className="mt-4 text-[40px] leading-[44px] sm:text-[45.28px] sm:leading-[47.09px]">
              Frequently Asked Questions
            </h1>
            <p className="mt-6 text-black/70">
              Straight answers on how we work, what we build and how we handle
              your data.
            </p>
          </header>

          {groups.map((g) => (
            <section key={g.id} id={g.id} className="mt-16 scroll-mt-28">
              <h2 className="mx-auto max-w-2xl text-2xl">{g.heading}</h2>
              <FaqAccordion items={g.items} />
            </section>
          ))}

          <div className="mx-auto mt-16 max-w-2xl text-center">
            <p className="text-black/70">Still have a question?</p>
            <div className="mt-6 flex justify-center">
              <Button href="/contact" variant="primary">
                Contact Us
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  )
}
