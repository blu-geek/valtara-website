interface LandingThemeToggleProps {
  theme: 'light' | 'dark'
  onToggle: () => void
}

// Same visual language as each prototype's own ThemeToggle, but this is a
// distinct component — these landing pages are ordinary marketing pages
// (under MarketingLayout), not part of the isolated prototype bundles, so
// they get their own local toggle rather than importing a prototype's.
export function LandingThemeToggle({ theme, onToggle }: LandingThemeToggleProps) {
  const isDark = theme === 'dark'

  return (
    <button
      onClick={onToggle}
      aria-pressed={isDark}
      className={`flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition-colors ${
        isDark
          ? 'border-white/20 bg-white/10 text-white hover:bg-white/15'
          : 'border-border bg-white text-black hover:bg-surface'
      }`}
    >
      <span>{isDark ? '🌙' : '☀️'}</span>
      {isDark ? 'Dark' : 'Light'}
    </button>
  )
}
