interface DonutSlice {
  label: string
  value: number
}

interface DonutChartProps {
  data: DonutSlice[]
  theme: 'light' | 'dark'
}

const SIZE = 180
const STROKE = 28
const RADIUS = (SIZE - STROKE) / 2
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

// Brand-consistent slice colors — no new hues, just brand-blue and
// accent-lime at descending opacities so it stays on-palette. Stroke and
// bg variants are both written out literally (not string-composed) so
// Tailwind's static scanner picks up every class.
const sliceClasses = [
  { stroke: 'stroke-brand-blue', bg: 'bg-brand-blue' },
  { stroke: 'stroke-accent-lime', bg: 'bg-accent-lime' },
  { stroke: 'stroke-brand-blue/60', bg: 'bg-brand-blue/60' },
  { stroke: 'stroke-accent-lime/60', bg: 'bg-accent-lime/60' },
  { stroke: 'stroke-brand-blue/30', bg: 'bg-brand-blue/30' },
]

export function DonutChart({ data, theme }: DonutChartProps) {
  const isDark = theme === 'dark'
  const total = data.reduce((sum, d) => sum + d.value, 0) || 1
  const cumulativeStarts = data.reduce<number[]>((acc, _, i) => {
    acc.push(i === 0 ? 0 : acc[i - 1] + data[i - 1].value)
    return acc
  }, [])

  return (
    <div className="flex flex-wrap items-center gap-6">
      <svg
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        className="h-[180px] w-[180px] shrink-0 -rotate-90"
        role="img"
        aria-label="Composition donut chart"
      >
        <circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          fill="none"
          strokeWidth={STROKE}
          className={isDark ? 'stroke-white/10' : 'stroke-border'}
        />
        {data.map((d, i) => {
          const fraction = d.value / total
          const dash = fraction * CIRCUMFERENCE
          const offset = -((cumulativeStarts[i] / total) * CIRCUMFERENCE)
          return (
            <circle
              key={d.label}
              cx={SIZE / 2}
              cy={SIZE / 2}
              r={RADIUS}
              fill="none"
              strokeWidth={STROKE}
              strokeDasharray={`${dash} ${CIRCUMFERENCE - dash}`}
              strokeDashoffset={offset}
              className={sliceClasses[i % sliceClasses.length].stroke}
              style={{ transition: 'stroke-dasharray 300ms, stroke-dashoffset 300ms' }}
            />
          )
        })}
      </svg>
      <ul className="flex flex-col gap-2">
        {data.map((d, i) => (
          <li key={d.label} className="flex items-center gap-2 text-sm">
            <span
              className={`h-2.5 w-2.5 rounded-full ${sliceClasses[i % sliceClasses.length].bg}`}
            />
            <span className={isDark ? 'text-white/80' : 'text-black/80'}>
              {d.label}
            </span>
            <span className={isDark ? 'text-white/50' : 'text-black/50'}>
              {d.value}%
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
