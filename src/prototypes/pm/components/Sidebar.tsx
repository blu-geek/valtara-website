export interface SidebarItem {
  id: string
  label: string
  icon: string
}

interface SidebarProps {
  items: SidebarItem[]
  active: string
  onChange: (id: string) => void
  theme: 'light' | 'dark'
}

// Desktop: vertical sidebar. Mobile: horizontal scroll strip. Same items,
// same active/onChange — just two layouts of the same nav, one hidden per
// breakpoint, so the parent only needs a single `flex flex-col sm:flex-row`
// wrapper around this and the content pane.
export function Sidebar({ items, active, onChange, theme }: SidebarProps) {
  const isDark = theme === 'dark'
  const borderClass = isDark ? 'border-white/10' : 'border-border'

  function itemClasses(isActive: boolean) {
    if (isActive) return 'bg-brand-blue text-white'
    return isDark
      ? 'text-white/60 hover:bg-white/5 hover:text-white'
      : 'text-black/60 hover:bg-surface hover:text-black'
  }

  return (
    <>
      <nav
        className={`hidden w-56 shrink-0 flex-col gap-1 border-r py-10 pr-4 sm:flex ${borderClass}`}
      >
        {items.map((item) => (
          <button
            key={item.id}
            onClick={() => onChange(item.id)}
            className={`flex items-center gap-3 rounded-xl px-4 py-2.5 text-left text-sm transition-colors ${itemClasses(item.id === active)}`}
          >
            <span aria-hidden="true">{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>
      <nav className={`flex gap-2 overflow-x-auto border-b p-4 sm:hidden ${borderClass}`}>
        {items.map((item) => (
          <button
            key={item.id}
            onClick={() => onChange(item.id)}
            className={`flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm transition-colors ${itemClasses(item.id === active)}`}
          >
            <span aria-hidden="true">{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>
    </>
  )
}
