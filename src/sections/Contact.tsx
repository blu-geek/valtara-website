import { Container } from '../components/Container'
import { SectionHeading } from '../components/SectionHeading'
import { GlowCard } from '../components/GlowCard'

export function Contact() {
  return (
    <section id="contact" className="bg-white py-32">
      <Container>
        <SectionHeading
          eyebrow="Reach Out"
          title="Get in Touch"
          description="Let's Connect — We're here to help with any questions."
        />
        <div className="mx-auto mt-16 grid max-w-5xl gap-8 sm:grid-cols-3">
          <GlowCard
            href="mailto:info@valtara.ai"
            innerClassName="items-center p-10 text-center"
          >
            <h3 className="text-xl">Send an Email</h3>
            <p className="mt-2 text-sm text-black/60">Reach out anytime.</p>
            <span className="text-brand-blue mt-4">info@valtara.ai</span>
          </GlowCard>
          <GlowCard
            href="tel:+13069000830"
            innerClassName="items-center p-10 text-center"
          >
            <h3 className="text-xl">Give Us a Call</h3>
            <p className="mt-2 text-sm text-black/60">
              Available weekdays, 8am – 5pm.
            </p>
            <span className="text-brand-blue mt-4">+1 (306) 9000 830</span>
          </GlowCard>
          <GlowCard
            href="https://www.calendly.com/f_o/30min"
            target="_blank"
            rel="noreferrer"
            innerClassName="items-center p-10 text-center"
          >
            <h3 className="text-xl">Book a Call</h3>
            <p className="mt-2 text-sm text-black/60">
              Pick a time that works for you.
            </p>
            <span className="text-brand-blue mt-4">30-minute intro call</span>
          </GlowCard>
        </div>
      </Container>
    </section>
  )
}
