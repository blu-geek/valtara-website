import { Link } from 'react-router-dom'
import { glowShellClasses, glowInnerClasses } from './GlowCard'
import type { ProductSuite } from '../data/productSuites'

function SuiteCardBody({
  suite,
  description,
}: {
  suite: ProductSuite
  description?: string
}) {
  return (
    <div className={glowInnerClasses}>
      <img
        src={suite.image}
        alt={suite.imageAlt}
        loading="lazy"
        className="border-border h-44 w-full border-b object-cover object-top"
      />
      <div className="flex flex-1 flex-col p-8">
        <h3 className="text-xl leading-snug uppercase">{suite.name}</h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-black/70">
          {description ?? suite.description}
        </p>
        <span className="text-brand-blue mt-6 text-sm">Learn more →</span>
      </div>
    </div>
  )
}

/** Glow-trimmed demo card — internal hrefs route via <Link>, external open a new tab. */
export function SuiteCard({
  suite,
  className = '',
  description,
}: {
  suite: ProductSuite
  className?: string
  /** Overrides suite.description (e.g. the short homepage summary). */
  description?: string
}) {
  const shellClasses = `${glowShellClasses} ${className}`.trim()

  if (suite.href.startsWith('/')) {
    return (
      <Link to={suite.href} className={shellClasses}>
        <SuiteCardBody suite={suite} description={description} />
      </Link>
    )
  }

  return (
    <a
      href={suite.href}
      {...(suite.href.startsWith('http')
        ? { target: '_blank', rel: 'noreferrer' }
        : {})}
      className={shellClasses}
    >
      <SuiteCardBody suite={suite} description={description} />
    </a>
  )
}
