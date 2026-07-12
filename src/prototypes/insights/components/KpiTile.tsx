interface KpiTileProps {
  label: string
  value: string
  theme: 'light' | 'dark'
}

export function KpiTile({ label, value, theme }: KpiTileProps) {
  const isDark = theme === 'dark'

  return (
    <div
      className={`rounded-2xl border p-6 ${
        isDark ? 'border-white/10 bg-white/5' : 'border-border bg-white'
      }`}
    >
      <p className={`text-sm ${isDark ? 'text-white/60' : 'text-black/60'}`}>
        {label}
      </p>
      <p className="mt-2 font-heading text-3xl">{value}</p>
    </div>
  )
}
