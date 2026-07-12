import type { ChartPoint } from '../data'

interface CompletionTrendChartProps {
  data: ChartPoint[]
  theme: 'light' | 'dark'
}

const HEIGHT = 200
const BAR_WIDTH = 40
const GAP = 20
const LABEL_PAD = 24

export function CompletionTrendChart({ data, theme }: CompletionTrendChartProps) {
  const isDark = theme === 'dark'
  const max = Math.max(...data.map((d) => d.value), 1)
  const width = data.length * (BAR_WIDTH + GAP)
  const chartHeight = HEIGHT - LABEL_PAD

  return (
    <svg
      viewBox={`0 0 ${width} ${HEIGHT}`}
      className="h-[200px] w-full"
      role="img"
      aria-label="Tasks completed per day"
    >
      {data.map((d, i) => {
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
              className="fill-brand-blue"
              style={{ transition: 'height 300ms, y 300ms' }}
            />
            <text
              x={x + BAR_WIDTH / 2}
              y={HEIGHT - 6}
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
