interface ThemeToggleProps {
  theme: 'light' | 'dark'
  onToggle: () => void
}

export function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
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
