import type { HeatmapCell } from '../data'

interface EngagementHeatmapProps {
  data: HeatmapCell[]
  theme: 'light' | 'dark'
}

const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const hours = Array.from({ length: 12 }, (_, i) => i * 2)

export function EngagementHeatmap({ data, theme }: EngagementHeatmapProps) {
  const isDark = theme === 'dark'
  const byKey = new Map(data.map((c) => [`${c.day}-${c.hour}`, c.intensity]))

  return (
    <div className="overflow-x-auto">
      <table className="border-separate border-spacing-1">
        <thead>
          <tr>
            <th className="w-10" />
            {hours.map((h) => (
              <th
                key={h}
                className={`text-[10px] font-normal ${isDark ? 'text-white/50' : 'text-black/50'}`}
              >
                {h}h
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {days.map((day) => (
            <tr key={day}>
              <td
                className={`pr-2 text-right text-[10px] ${isDark ? 'text-white/50' : 'text-black/50'}`}
              >
                {day}
              </td>
              {hours.map((h) => {
                const intensity = byKey.get(`${day}-${h}`) ?? 0
                return (
                  <td key={h}>
                    <div
                      title={`${day} ${h}:00 — ${Math.round(intensity * 100)}% engagement`}
                      className="h-4 w-4 rounded-sm bg-brand-blue"
                      style={{ opacity: 0.08 + intensity * 0.92 }}
                    />
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
