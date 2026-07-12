import type { Breakdown } from '../data'

interface AudiencePanelProps {
  title: string
  data: Breakdown[]
  theme: 'light' | 'dark'
}

export function AudiencePanel({ title, data, theme }: AudiencePanelProps) {
  const isDark = theme === 'dark'

  return (
    <div>
      <p className={`text-sm ${isDark ? 'text-white/60' : 'text-black/60'}`}>
        {title}
      </p>
      <ul className="mt-3 flex flex-col gap-2">
        {data.map((d) => (
          <li key={d.label}>
            <div className="flex items-center justify-between text-sm">
              <span className={isDark ? 'text-white/80' : 'text-black/80'}>
                {d.label}
              </span>
              <span className={isDark ? 'text-white/50' : 'text-black/50'}>
                {d.value}%
              </span>
            </div>
            <div
              className={`mt-1 h-1.5 w-full overflow-hidden rounded-full ${
                isDark ? 'bg-white/10' : 'bg-surface'
              }`}
            >
              <div
                className="h-full rounded-full bg-brand-blue transition-[width] duration-300"
                style={{ width: `${d.value}%` }}
              />
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
