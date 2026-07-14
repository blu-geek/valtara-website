import { useEffect, useState } from 'react'
import { Button } from '../components/Button'

// The live site's interactive-hero gallery images, crossfading with a slow
// Ken Burns zoom as the stand-in for the deferred HLS video background.
// When the video is ready, the slideshow layer is what it replaces.
const slides = [
  '/images/hero/gallery-1.avif',
  '/images/hero/gallery-2.avif',
  '/images/hero/gallery-3.avif',
  '/images/hero/gallery-4.avif',
  '/images/hero/gallery-5.avif',
  '/images/hero/gallery-6.avif',
  '/images/hero/meeting-room.avif',
  '/images/hero/touchscreen.avif',
]

const SLIDE_INTERVAL_MS = 6000

// Layout per Luminex.md: full-screen hero, content bottom-left.
export function Hero() {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const id = setInterval(
      () => setActive((a) => (a + 1) % slides.length),
      SLIDE_INTERVAL_MS,
    )
    return () => clearInterval(id)
  }, [])

  return (
    <section className="relative h-screen w-full overflow-hidden bg-black">
      {/* Slideshow layer (future HLS video slot) */}
      {slides.map((src, i) => (
        <img
          key={src}
          src={src}
          alt=""
          aria-hidden="true"
          loading={i === 0 ? 'eager' : 'lazy'}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 motion-reduce:animate-none ${
            i === active ? 'animate-kenburns opacity-100' : 'opacity-0'
          }`}
        />
      ))}

      {/* Secondary brand accent — purple glow, echoing the neon dashboard
          glow already present in the source imagery. Blended with
          mix-blend-screen so it adds color without flattening the image. */}
      <div className="absolute inset-0 bg-gradient-to-bl from-accent-purple/35 via-transparent to-transparent mix-blend-screen" />

      {/* Legibility scrim */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

      {/* Bottom-left hero content */}
      <div className="absolute bottom-16 left-4 max-w-2xl text-white sm:left-8 lg:left-16">
        <h1 className="text-5xl leading-tight sm:text-6xl lg:text-[90.4px] lg:leading-[94px]">
          Unleashing the Power of AI
        </h1>
        <p className="mt-6 max-w-xl text-white/80">
          Our Human-in-the-Loop smart and scalable AI systems with a culture of
          compliance, explainability and precision is a blueprint for every
          solution tailored to your use case regardless of domain.
        </p>
        <div className="mt-8">
          <Button
            href="https://www.calendly.com/f_o/30min"
            target="_blank"
            rel="noreferrer"
            variant="primary"
          >
            Book a Demo
          </Button>
        </div>
      </div>
    </section>
  )
}
