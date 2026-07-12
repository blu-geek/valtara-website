import { demandMultiplier } from '../data'
import type { Demand } from '../data'

interface DemandPricingPanelProps {
  demand: Demand
  onChange: (demand: Demand) => void
  theme: 'light' | 'dark'
}

const demandOptions: { id: Demand; label: string }[] = [
  { id: 'low', label: 'Low' },
  { id: 'medium', label: 'Medium' },
  { id: 'high', label: 'High' },
]

export function DemandPricingPanel({ demand, onChange, theme }: DemandPricingPanelProps) {
  const isDark = theme === 'dark'

  return (
    <div
      className={`flex flex-wrap items-center justify-between gap-4 rounded-2xl border p-4 ${
        isDark ? 'border-white/10 bg-white/5' : 'border-border bg-white'
      }`}
    >
      <div>
        <p className={`text-sm ${isDark ? 'text-white/60' : 'text-black/60'}`}>
          Today's Demand
        </p>
        <p className="mt-1 text-sm text-brand-blue">
          Rates ×{demandMultiplier[demand].toFixed(2)}
        </p>
      </div>
      <div
        className={`inline-flex rounded-full border p-1 ${
          isDark ? 'border-white/15' : 'border-border'
        }`}
      >
        {demandOptions.map((opt) => {
          const active = opt.id === demand
          return (
            <button
              key={opt.id}
              onClick={() => onChange(opt.id)}
              className={`rounded-full px-4 py-1.5 text-sm transition-colors ${
                active
                  ? 'bg-brand-blue text-white'
                  : isDark
                    ? 'text-white/60 hover:text-white'
                    : 'text-black/60 hover:text-black'
              }`}
            >
              {opt.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}
