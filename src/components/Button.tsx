import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react'
import { buttonClasses } from './buttonClasses'
import type { ButtonVariant } from './buttonClasses'

interface ButtonAsLink extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: ButtonVariant
  href: string
}

interface ButtonAsButton extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  href?: undefined
}

type ButtonProps = ButtonAsLink | ButtonAsButton

export function Button({
  variant = 'primary',
  className = '',
  ...props
}: ButtonProps) {
  const classes = buttonClasses(variant, className)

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
