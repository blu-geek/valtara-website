import type { ChartPoint } from '../data'

interface BarChartProps {
  data: ChartPoint[]
  forecastValue?: number
  forecastLabel?: string
  theme: 'light' | 'dark'
}

const HEIGHT = 220
const BAR_WIDTH = 48
const GAP = 24
const LABEL_PAD = 28

export function BarChart({ data, forecastValue, forecastLabel, theme }: BarChartProps) {
  const isDark = theme === 'dark'
  const bars = forecastValue
    ? [...data, { label: forecastLabel ?? 'Forecast', value: forecastValue }]
    : data
  const max = Math.max(...bars.map((d) => d.value), 1)
  const width = bars.length * (BAR_WIDTH + GAP)
  const chartHeight = HEIGHT - LABEL_PAD

  return (
    <svg
      viewBox={`0 0 ${width} ${HEIGHT}`}
      className="h-[220px] w-full"
      role="img"
      aria-label="Engagement trend bar chart"
    >
      {bars.map((d, i) => {
        const isForecast = forecastValue !== undefined && i === bars.length - 1
        const barHeight = (d.value / max) * chartHeight
        const x = i * (BAR_WIDTH + GAP)
        const y = chartHeight - barHeight
        return (
          <g key={d.label}>
            <rect
              x={x}
              y={y}
              width={BAR_WIDTH}
              height={barHeight}
              rx={6}
              className={
                isForecast
                  ? 'fill-brand-blue/40'
                  : isDark
                    ? 'fill-brand-blue'
                    : 'fill-brand-blue'
              }
              style={{ transition: 'height 300ms, y 300ms' }}
            />
            <text
              x={x + BAR_WIDTH / 2}
              y={HEIGHT - 8}
              textAnchor="middle"
              className={`text-[10px] ${isDark ? 'fill-white/60' : 'fill-black/60'}`}
            >
              {d.label}
            </text>
          </g>
        )
      })}
    </svg>
  )
}
