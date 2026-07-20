import { useState } from 'react'
import type { AutomationRule } from '../data'

interface AutomationsPanelProps {
  rules: AutomationRule[]
  theme: 'light' | 'dark'
}

export function AutomationsPanel({ rules: initialRules, theme }: AutomationsPanelProps) {
  const [rules, setRules] = useState(initialRules)
  const isDark = theme === 'dark'
  const borderClass = isDark ? 'border-white/10' : 'border-border'
  const mutedText = isDark ? 'text-white/60' : 'text-black/60'

  function toggle(id: string) {
    setRules((prev) =>
      prev.map((rule) => (rule.id === id ? { ...rule, enabled: !rule.enabled } : rule)),
    )
  }

  return (
    <div className="flex flex-col gap-3">
      {rules.map((rule) => (
        <div
          key={rule.id}
          className={`flex items-center justify-between gap-6 rounded-2xl border p-5 ${borderClass}`}
        >
          <div>
            <p className="font-heading text-base">{rule.name}</p>
            <p className={`mt-1 text-sm ${mutedText}`}>{rule.description}</p>
          </div>
          <button
            onClick={() => toggle(rule.id)}
            role="switch"
            aria-checked={rule.enabled}
            aria-label={rule.name}
            className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${
              rule.enabled ? 'bg-brand-blue' : isDark ? 'bg-white/15' : 'bg-black/15'
            }`}
          >
            <span
              className={`absolute top-1 h-5 w-5 rounded-full bg-white transition-transform ${
                rule.enabled ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>
      ))}
    </div>
  )
}
