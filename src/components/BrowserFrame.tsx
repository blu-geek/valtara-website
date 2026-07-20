interface BrowserFrameProps {
  image: string
  imageAlt: string
  /** Shown in the mock URL bar — a domain, or an internal path like "valtara.ai/suites/insights". */
  label: string
  className?: string
}

// Browser-chrome frame around a product screenshot: traffic-light dots + a
// slim URL bar, wrapped in the sitewide gradient glow trim. Hover lifts and
// intensifies the glow (GlowCard's treatment, adapted — the frame needs its
// own inner chrome, so it doesn't reuse the component directly).
export function BrowserFrame({ image, imageAlt, label, className = '' }: BrowserFrameProps) {
  return (
    <div
      className={`group from-accent-purple/60 via-brand-blue/40 to-accent-purple/60 rounded-2xl bg-gradient-to-br p-px transition-transform duration-300 ease-out hover:-translate-y-1 ${className}`}
    >
      <div className="overflow-hidden rounded-[15px] bg-white/90 backdrop-blur-xl transition-shadow duration-300 group-hover:shadow-[0_0_36px_-8px_rgba(56,152,236,0.55),0_0_28px_-10px_rgba(124,77,255,0.5)]">
        <div className="border-border flex items-center gap-3 border-b bg-surface px-4 py-2.5">
          <span className="flex gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          </span>
          <span className="border-border flex-1 truncate rounded-full border bg-white px-3 py-0.5 text-xs text-black/50">
            {label}
          </span>
        </div>
        <img
          src={image}
          alt={imageAlt}
          loading="lazy"
          className="aspect-[16/10] w-full object-cover object-top"
        />
      </div>
    </div>
  )
}
