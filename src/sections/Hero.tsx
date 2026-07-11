import { Button } from '../components/Button'

// Layout per Luminex.md: full-screen hero, content bottom-left.
// HLS video background is deferred — the gradient div below is its stand-in
// and will be replaced by an <HlsVideo> layer when the video is wired in.
export function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Video placeholder layer */}
      <div className="to-brand-blue/60 absolute inset-0 bg-gradient-to-br from-black via-[#0a1929]" />

      {/* Legibility scrim */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

      {/* Bottom-left hero content */}
      <div className="absolute bottom-16 left-4 max-w-2xl text-white sm:left-8 lg:left-16">
        <h1 className="text-5xl leading-tight sm:text-6xl lg:text-[90.4px] lg:leading-[94px]">
          Unleashing the Power of AI
        </h1>
        <p className="mt-6 max-w-xl text-white/70">
          Our Human-in-the-Loop smart and scalable AI systems with a culture of
          compliance, explainability and precision is a blueprint for every
          solution tailored to your use case regardless of domain.
        </p>
        <div className="mt-8">
          <Button href="#solutions" variant="primary">
            Deploy
          </Button>
        </div>
      </div>
    </section>
  )
}
