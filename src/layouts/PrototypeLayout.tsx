import type { ComponentType, SVGProps } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { Analytics } from '@vercel/analytics/react'
import { vercelAnalyticsEnabled } from '../data/analyticsFlags'
import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  YouTubeIcon,
  XIcon,
} from '../components/icons/SocialIcons'

const suiteNames: Record<string, string> = {
  '/suites/insights': 'Valtara Insights',
  '/suites/pm': 'Valt PM Suite',
  '/suites/hospitality': 'Valt Hospitality Suite',
}

const socials: {
  label: string
  href: string
  Icon: ComponentType<SVGProps<SVGSVGElement>>
}[] = [
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/profile.php?id=61575683022969',
    Icon: FacebookIcon,
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/valtaraai/',
    Icon: InstagramIcon,
  },
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/company/valtara-ai',
    Icon: LinkedInIcon,
  },
  {
    label: 'YouTube',
    href: 'https://www.youtube.com/@valtaraAI',
    Icon: YouTubeIcon,
  },
  { label: 'X', href: 'https://x.com/@valtara_ai', Icon: XIcon },
]

export function PrototypeLayout() {
  const { pathname } = useLocation()
  const suiteName = suiteNames[pathname] ?? 'Valtara AI'

  return (
    <div className="flex min-h-screen flex-col bg-surface text-black">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-gradient-to-r focus:from-brand-blue focus:to-accent-purple focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-border bg-white px-6 py-4">
        <div className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-2 sm:gap-4">
          <Link to="/" className="flex shrink-0 items-center gap-2">
            <img src="/logo.webp" alt="Valtara AI" className="h-8 w-8" />
            <span className="font-heading text-lg">Valtara | AI</span>
          </Link>
          <span className="text-black/30">/</span>
          <span className="font-heading text-lg">{suiteName}</span>
          <span className="rounded-full bg-accent-lime px-3 py-1 text-xs font-normal tracking-wide text-black uppercase">
            Live Prototype
          </span>
        </div>
        <Link to="/" className="text-sm text-brand-blue hover:underline">
          ← Exit to valtara.ai
        </Link>
      </header>

      <main id="main-content" className="flex-1">
        <Outlet />
      </main>
      {/* Vercel Web Analytics for the demo prototypes (same switch as the
          marketing layout). */}
      {vercelAnalyticsEnabled && <Analytics />}

      <footer className="border-t border-border bg-white px-6 py-4">
        <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-black/60">
          <a
            href="mailto:info@valtara.ai"
            className="hover:text-brand-blue transition-colors"
          >
            info@valtara.ai
          </a>
          <ul className="flex flex-wrap gap-4">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-brand-blue transition-colors"
                >
                  <s.Icon className="h-4 w-4" />
                  <span className="sr-only">{s.label}</span>
                </a>
              </li>
            ))}
          </ul>
          <p>&copy; {new Date().getFullYear()} Valtara Inc.</p>
        </div>
      </footer>
    </div>
  )
}
