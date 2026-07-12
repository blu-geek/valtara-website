interface PriorityBreakdownProps {
  data: { label: string; value: number; max: number }[]
  theme: 'light' | 'dark'
}

export function PriorityBreakdown({ data, theme }: PriorityBreakdownProps) {
  const isDark = theme === 'dark'

  return (
    <ul className="flex flex-col gap-3">
      {data.map((d) => (
        <li key={d.label}>
          <div className="flex items-center justify-between text-sm">
            <span className={isDark ? 'text-white/80' : 'text-black/80'}>{d.label}</span>
            <span className={isDark ? 'text-white/50' : 'text-black/50'}>{d.value}</span>
          </div>
          <div
            className={`mt-1 h-1.5 w-full overflow-hidden rounded-full ${
              isDark ? 'bg-white/10' : 'bg-surface'
            }`}
          >
            <div
              className="h-full rounded-full bg-brand-blue transition-[width] duration-300"
              style={{ width: `${d.max > 0 ? (d.value / d.max) * 100 : 0}%` }}
            />
          </div>
        </li>
      ))}
    </ul>
  )
}
