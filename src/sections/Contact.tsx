import { Container } from '../components/Container'
import { SectionHeading } from '../components/SectionHeading'

export function Contact() {
  return (
    <section id="contact" className="bg-white py-32">
      <Container>
        <SectionHeading
          eyebrow="Reach Out"
          title="Get in Touch"
          description="Let's Connect — We're here to help with any questions."
        />
        <div className="mx-auto mt-16 grid max-w-3xl gap-8 sm:grid-cols-2">
          <a
            href="mailto:info@valtara.ai"
            className="border-border flex flex-col items-center rounded-2xl border p-10 text-center transition-shadow hover:shadow-lg"
          >
            <h3 className="text-xl">Send an Email</h3>
            <p className="mt-2 text-sm text-black/60">Reach out anytime.</p>
            <span className="text-brand-blue mt-4">info@valtara.ai</span>
          </a>
          <a
            href="tel:+13069000830"
            className="border-border flex flex-col items-center rounded-2xl border p-10 text-center transition-shadow hover:shadow-lg"
          >
            <h3 className="text-xl">Give Us a Call</h3>
            <p className="mt-2 text-sm text-black/60">
              Available weekdays, 8am – 5pm.
            </p>
            <span className="text-brand-blue mt-4">+1 (306) 9000 830</span>
          </a>
        </div>
      </Container>
    </section>
  )
}
