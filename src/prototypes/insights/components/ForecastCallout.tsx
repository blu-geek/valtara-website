interface ForecastCalloutProps {
  value: number
  deltaPct: number
  theme: 'light' | 'dark'
}

export function ForecastCallout({ value, deltaPct, theme }: ForecastCalloutProps) {
  const isDark = theme === 'dark'

  return (
    <div
      className={`flex items-center gap-3 rounded-2xl border border-dashed p-4 ${
        isDark ? 'border-brand-blue/40 bg-brand-blue/5' : 'border-brand-blue/40 bg-brand-blue/5'
      }`}
    >
      <span className="text-xl">🔮</span>
      <p className={`text-sm ${isDark ? 'text-white/80' : 'text-black/80'}`}>
        Predicted next period engagement:{' '}
        <span className="font-heading text-brand-blue">
          {value.toLocaleString()}
        </span>{' '}
        <span className="text-brand-blue">(+{deltaPct}%)</span>
      </p>
    </div>
  )
}
