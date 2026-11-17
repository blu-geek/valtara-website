import { useEffect, useState } from 'react'
import { Button } from '../components/Button'
import { activeHeroVariant as hero, heroTrustLine } from '../data/hero'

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
      <div className="absolute bottom-16 left-4 right-4 max-w-2xl text-white lg:max-w-4xl sm:left-8 lg:left-16">
        <p className="mb-4 text-sm uppercase tracking-[0.18em] text-white/70">
          {hero.eyebrow}
        </p>
        <h1 className="text-[2.5rem] leading-[1.1] sm:text-6xl sm:leading-tight lg:text-[90.4px] lg:leading-[94px]">
          {hero.headline}
        </h1>
        <p className="mt-6 max-w-xl text-white/80">{hero.subhead}</p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Button href={hero.primaryCta.href} variant="primary">
            {hero.primaryCta.label}
          </Button>
          <Button
            href={hero.secondaryCta.href}
            target="_blank"
            rel="noreferrer"
            variant="ghost"
          >
            {hero.secondaryCta.label}
          </Button>
        </div>
        <p className="mt-6 text-sm text-white/60">
          {heroTrustLine.join(' · ')}
        </p>
      </div>
    </section>
  )
}
