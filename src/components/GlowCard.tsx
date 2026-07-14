import type { AnchorHTMLAttributes, HTMLAttributes, ReactNode } from 'react'

// Shared "rich card" shell used across the site wherever a flat white
// bordered card used to be: a thin gradient-purple/blue trim (via a
// padding-box gradient background peeking out 1px around a glass inner
// panel), a frosted/backdrop-blur inner surface, and a float-up + neon
// glow on hover — the same blue/purple glow recipe already used on
// Button's primary variant, applied here at card scale.
export const glowShellClasses =
  'group relative flex flex-col overflow-hidden rounded-2xl bg-gradient-to-br from-accent-purple/60 via-brand-blue/40 to-accent-purple/60 p-px transition-transform duration-300 ease-out hover:-translate-y-1'

export const glowInnerClasses =
  'flex h-full flex-1 flex-col overflow-hidden rounded-[15px] bg-white/85 backdrop-blur-xl transition-shadow duration-300 group-hover:shadow-[0_0_32px_-8px_rgba(56,152,236,0.55),0_0_26px_-10px_rgba(124,77,255,0.5)]'

interface GlowCardBaseProps {
  children: ReactNode
  className?: string
  innerClassName?: string
}

type GlowCardAsLink = GlowCardBaseProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'className'> & { href: string }

type GlowCardAsDiv = GlowCardBaseProps &
  Omit<HTMLAttributes<HTMLDivElement>, 'className'> & { href?: undefined }

type GlowCardProps = GlowCardAsLink | GlowCardAsDiv

export function GlowCard({
  children,
  className = '',
  innerClassName = '',
  ...props
}: GlowCardProps) {
  const inner = <div className={`${glowInnerClasses} ${innerClassName}`}>{children}</div>

  if (props.href !== undefined) {
    return (
      <a
        className={`${glowShellClasses} ${className}`}
        {...(props as AnchorHTMLAttributes<HTMLAnchorElement>)}
      >
        {inner}
      </a>
    )
  }

  return (
    <div
      className={`${glowShellClasses} ${className}`}
      {...(props as HTMLAttributes<HTMLDivElement>)}
    >
      {inner}
    </div>
  )
}
