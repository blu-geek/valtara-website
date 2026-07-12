interface Tab {
  id: string
  label: string
}

interface TabNavProps {
  tabs: Tab[]
  active: string
  onChange: (id: string) => void
  theme: 'light' | 'dark'
}

export function TabNav({ tabs, active, onChange, theme }: TabNavProps) {
  const isDark = theme === 'dark'

  return (
    <div
      className={`inline-flex rounded-full border p-1 ${
        isDark ? 'border-white/15' : 'border-border'
      }`}
    >
      {tabs.map((tab) => {
        const isActive = tab.id === active
        return (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className={`rounded-full px-5 py-2 text-sm transition-colors ${
              isActive
                ? 'bg-brand-blue text-white'
                : isDark
                  ? 'text-white/60 hover:text-white'
                  : 'text-black/60 hover:text-black'
            }`}
          >
            {tab.label}
          </button>
        )
      })}
    </div>
  )
}
