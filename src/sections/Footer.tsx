import type { ComponentType, SVGProps } from 'react'
import { Container } from '../components/Container'
import { TrustStrip } from '../components/TrustStrip'
import { openCookieSettings } from '../components/cookieConsent'
import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  YouTubeIcon,
  XIcon,
} from '../components/icons/SocialIcons'

interface FooterLink {
  label: string
  href: string
  external?: boolean
}

interface SocialLink {
  label: string
  href: string
  Icon: ComponentType<SVGProps<SVGSVGElement>>
}

// Links per audit/site-audit.md — Footer section. Internal labels map to
// section anchors; external ones to their audited subdomains.
const columns: { heading: string; links: FooterLink[] }[] = [
  {
    heading: 'Explore',
    links: [
      { label: 'Demos', href: '/#ai-suites' },
      { label: 'Products', href: '/#products' },
      { label: 'Contact', href: '/#contact' },
      { label: 'Blog', href: 'https://blog.valtara.ai', external: true },
      {
        label: 'AI Readiness Intake',
        href: 'https://enablement.valtara.ai',
        external: true,
      },
      { label: 'Executive Portfolio', href: '/#start-here-leaders' },
    ],
  },
  {
    heading: 'Discover',
    links: [
      { label: 'Enterprise AI', href: '/#enterprise-ai' },
      { label: 'Analytics', href: '/#predictive-analytics' },
      { label: 'Testimonials', href: '/#testimonials' },
      {
        label: 'Careers',
        href: 'mailto:info@valtara.ai?subject=Careers%20at%20Valtara%20AI',
      },
    ],
  },
  {
    heading: 'Navigate',
    links: [
      {
        label: 'Privacy',
        href: 'https://legal.valtara.ai/privacy-policy',
        external: true,
      },
      {
        label: 'Terms',
        href: 'https://legal.valtara.ai/terms-of-service',
        external: true,
      },
      {
        label: 'Podcast',
        href: 'https://open.spotify.com/show/5QlCRINKbLxHgqUl51esZe',
        external: true,
      },
      { label: 'FAQ', href: 'https://faq.valtara.ai', external: true },
    ],
  },
]

const socials: SocialLink[] = [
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

export function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="via-accent-purple/60 h-px w-full bg-gradient-to-r from-transparent to-transparent" />
      <Container className="py-20">
        <div className="grid gap-12 md:grid-cols-[2fr_1fr_1fr_1fr]">
          <div>
            <a href="/" className="flex items-center gap-2">
              <img src="/logo.webp" alt="Valtara AI" className="h-9 w-9" />
              <span className="font-heading text-xl">Valtara | AI</span>
            </a>
            <ul className="mt-4 -ml-3 flex flex-wrap gap-1">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-11 w-11 items-center justify-center text-white/60 transition-colors hover:text-white"
                  >
                    <s.Icon className="h-4 w-4" />
                    <span className="sr-only">{s.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {columns.map((col) => (
            <div key={col.heading}>
              <p className="text-sm tracking-wide text-white/50 uppercase">
                {col.heading}
              </p>
              <ul className="mt-3 flex flex-col">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      {...(link.external
                        ? { target: '_blank', rel: 'noreferrer' }
                        : {})}
                      className="inline-block py-2 text-sm text-white/70 transition-colors hover:text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
                {col.heading === 'Navigate' && (
                  <li>
                    {/* A button, not a link: it only reopens the consent
                        panel. Click handler only — nothing browser-only runs
                        during render, so the SSR markup is unchanged. */}
                    <button
                      type="button"
                      onClick={openCookieSettings}
                      className="py-2 text-left text-sm text-white/70 transition-colors hover:text-white"
                    >
                      Cookie settings
                    </button>
                  </li>
                )}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16">
          <TrustStrip />
        </div>

        {/* Year is baked in at build time; suppress the mismatch if a
            visitor's clock has rolled into a new year since the deploy. */}
        <p
          className="mt-8 text-center text-sm text-white/50"
          suppressHydrationWarning
        >
          © {new Date().getFullYear()}. Valtara Inc. All Rights Reserved.
        </p>
      </Container>
    </footer>
  )
}
