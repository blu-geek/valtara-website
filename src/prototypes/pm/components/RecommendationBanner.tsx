interface RecommendationBannerProps {
  isBottlenecked: boolean
  theme: 'light' | 'dark'
}

export function RecommendationBanner({ isBottlenecked, theme }: RecommendationBannerProps) {
  const isDark = theme === 'dark'

  return (
    <div
      className={`flex items-center gap-3 rounded-2xl border border-dashed border-brand-blue/40 p-4 ${
        isDark ? 'bg-brand-blue/5' : 'bg-brand-blue/5'
      }`}
    >
      <span className="text-xl">💡</span>
      <p className={`text-sm ${isDark ? 'text-white/80' : 'text-black/80'}`}>
        {isBottlenecked
          ? 'In Progress is over capacity — consider reassigning a task or pulling in help before it slows the whole board down.'
          : 'Board is healthy — no action needed right now.'}
      </p>
    </div>
  )
}
