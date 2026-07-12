import { timeRanges } from '../data'
import type { TimeRange } from '../data'

interface TimeRangeFilterProps {
  value: TimeRange
  onChange: (value: TimeRange) => void
  theme: 'light' | 'dark'
}

export function TimeRangeFilter({ value, onChange, theme }: TimeRangeFilterProps) {
  const isDark = theme === 'dark'

  return (
    <div
      className={`inline-flex rounded-full border p-1 ${
        isDark ? 'border-white/15' : 'border-border'
      }`}
    >
      {timeRanges.map((range) => {
        const active = range.id === value
        return (
          <button
            key={range.id}
            onClick={() => onChange(range.id)}
            className={`rounded-full px-4 py-1.5 text-sm transition-colors ${
              active
                ? 'bg-brand-blue text-white'
                : isDark
                  ? 'text-white/60 hover:text-white'
                  : 'text-black/60 hover:text-black'
            }`}
          >
            {range.label}
          </button>
        )
      })}
    </div>
  )
}
