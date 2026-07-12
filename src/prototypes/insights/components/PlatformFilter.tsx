import { platforms } from '../data'
import type { Platform } from '../data'

interface PlatformFilterProps {
  value: Platform
  onChange: (value: Platform) => void
  theme: 'light' | 'dark'
}

export function PlatformFilter({ value, onChange, theme }: PlatformFilterProps) {
  const isDark = theme === 'dark'

  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value as Platform)}
      aria-label="Filter by platform"
      className={`rounded-full border px-4 py-2 text-sm focus:ring-2 focus:ring-brand-blue focus:outline-none ${
        isDark
          ? 'border-white/15 bg-white/5 text-white'
          : 'border-border bg-white text-black'
      }`}
    >
      <option value="all">All Platforms</option>
      {platforms.map((p) => (
        <option key={p.id} value={p.id}>
          {p.label}
        </option>
      ))}
    </select>
  )
}
