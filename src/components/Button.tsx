import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react'

type Variant = 'primary' | 'ghost'

const variantClasses: Record<Variant, string> = {
  primary:
    'bg-gradient-to-r from-brand-blue to-accent-purple text-white ring-1 ring-white/25 shadow-[0_0_18px_-4px_rgba(124,77,255,0.6),0_0_12px_-4px_rgba(56,152,236,0.5)] hover:shadow-[0_0_28px_-4px_rgba(124,77,255,0.8),0_0_20px_-4px_rgba(56,152,236,0.65)] hover:ring-white/40',
  ghost: 'border border-white/40 text-white hover:bg-white/10',
}

const baseClasses =
  'inline-flex items-center justify-center rounded-full px-5 py-2.5 text-base font-body font-normal transition-all'

interface ButtonAsLink extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: Variant
  href: string
}

interface ButtonAsButton extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  href?: undefined
}

type ButtonProps = ButtonAsLink | ButtonAsButton

export function Button({
  variant = 'primary',
  className = '',
  ...props
}: ButtonProps) {
  const classes = `${baseClasses} ${variantClasses[variant]} ${className}`

  if (props.href !== undefined) {
    return (
      <a
        className={classes}
        {...(props as AnchorHTMLAttributes<HTMLAnchorElement>)}
      />
    )
  }

  return (
    <button
      className={classes}
      {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}
    />
  )
}
