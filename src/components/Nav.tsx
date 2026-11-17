import { useEffect, useRef, useState } from 'react'
import { navMenus, navCta } from '../data/nav'
import { Button } from './Button'

export function Nav() {
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const navRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null)
      }
    }
    document.addEventListener('mousedown', onClickOutside)
    return () => document.removeEventListener('mousedown', onClickOutside)
  }, [])

  // The 30%-black glass reads well over the dark hero but washes out over
  // the light sections below it — deepen the tint once the page scrolls.
  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 80)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto mt-4 max-w-[1280px] px-4" ref={navRef}>
        <nav
          className={`flex items-center justify-between rounded-full border border-white/15 px-6 py-3 text-white backdrop-blur-xl backdrop-saturate-150 transition-colors duration-300 shadow-[0_0_20px_-6px_rgba(56,152,236,0.5),0_0_30px_-8px_rgba(124,77,255,0.4)] ${
            scrolled ? 'bg-black/75' : 'bg-black/30'
          }`}
        >
          <a href="/" className="flex items-center gap-2">
            <img src="/logo.webp" alt="Valtara AI" className="h-8 w-8" />
            <span className="font-heading text-lg">Valtara | AI</span>
          </a>

          {/* Desktop menu */}
          <div className="hidden items-center gap-6 md:flex">
            {navMenus.map((menu) => (
              <div key={menu.label} className="relative">
                <button
                  className="flex items-center gap-1 py-1 text-white/90 transition-colors hover:text-white"
                  onClick={() =>
                    setOpenMenu(openMenu === menu.label ? null : menu.label)
                  }
                  aria-expanded={openMenu === menu.label}
                >
                  {menu.label}
                  <svg
                    className={`h-3 w-3 transition-transform ${openMenu === menu.label ? 'rotate-180' : ''}`}
                    viewBox="0 0 12 12"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M2 4l4 4 4-4"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>

                {openMenu === menu.label && (
                  <div className="absolute top-full left-1/2 mt-3 w-[560px] -translate-x-1/2 rounded-2xl border border-white/10 bg-black/70 p-6 shadow-[0_10px_40px_-12px_rgba(124,77,255,0.35)] backdrop-blur-xl">
                    <div className="grid grid-cols-2 gap-6">
                      {menu.groups.map((group) => (
                        <div key={group.heading}>
                          {group.href ? (
                            <a
                              href={group.href}
                              onClick={() => setOpenMenu(null)}
                              className="mb-2 block text-xs tracking-wide text-white/50 uppercase transition-colors hover:text-white"
                            >
                              {group.heading}
                            </a>
                          ) : (
                            <p className="mb-2 text-xs tracking-wide text-white/50 uppercase">
                              {group.heading}
                            </p>
                          )}
                          <ul className="flex flex-col gap-1">
                            {group.items.map((item) => (
                              <li key={item.label}>
                                <a
                                  href={item.href}
                                  {...(item.external
                                    ? { target: '_blank', rel: 'noreferrer' }
                                    : {})}
                                  className="block rounded-lg p-2 transition-colors hover:bg-white/10"
                                  onClick={() => setOpenMenu(null)}
                                >
                                  <span className="block text-sm text-white">
                                    {item.label}
                                  </span>
                                  {item.description && (
                                    <span className="block text-xs text-white/60">
                                      {item.description}
                                    </span>
                                  )}
                                </a>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}

            <Button
              href={navCta.href}
              target="_blank"
              rel="noreferrer"
              variant="primary"
            >
              {navCta.label}
            </Button>
          </div>

          {/* Mobile hamburger */}
          <button
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              {mobileOpen ? (
                <path
                  d="M3 3l10 10M13 3L3 13"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M2 4h12M2 8h12M2 12h12"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>
        </nav>

        {/* Mobile menu panel */}
        {mobileOpen && (
          <div className="mt-2 max-h-[calc(100svh-6.5rem)] overflow-y-auto overscroll-contain rounded-2xl border border-white/10 bg-black/90 p-6 text-white shadow-[0_10px_40px_-12px_rgba(124,77,255,0.35)] backdrop-blur-xl md:hidden">
            {navMenus.map((menu) => (
              <div key={menu.label} className="mb-4">
                <p className="mb-2 text-xs tracking-wide text-white/50 uppercase">
                  {menu.label}
                </p>
                {menu.groups.map((group) => (
                  <div key={group.heading} className="mb-2">
                    {group.href && (
                      <a
                        href={group.href}
                        onClick={() => setMobileOpen(false)}
                        className="mb-1 block px-2 text-[11px] tracking-wide text-white/40 uppercase transition-colors hover:text-white"
                      >
                        {group.heading}
                      </a>
                    )}
                    <ul className="flex flex-col gap-1">
                    {group.items.map((item) => (
                      <li key={item.label}>
                        <a
                          href={item.href}
                          {...(item.external
                            ? { target: '_blank', rel: 'noreferrer' }
                            : {})}
                          className="block rounded-lg p-2 text-sm transition-colors hover:bg-white/10"
                          onClick={() => setMobileOpen(false)}
                        >
                          {item.label}
                        </a>
                      </li>
                    ))}
                    </ul>
                  </div>
                ))}
              </div>
            ))}
            <Button
              href={navCta.href}
              target="_blank"
              rel="noreferrer"
              variant="primary"
              className="w-full"
            >
              {navCta.label}
            </Button>
          </div>
        )}
      </div>
    </header>
  )
}
