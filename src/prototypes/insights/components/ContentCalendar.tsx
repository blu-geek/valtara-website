import { platforms } from '../data'
import type { ScheduledPost } from '../data'

const platformLabel = Object.fromEntries(platforms.map((p) => [p.id, p.label]))

const statusStyle: Record<
  ScheduledPost['status'],
  { label: string; light: string; dark: string }
> = {
  scheduled: { label: 'Scheduled', light: 'bg-accent-lime/30 text-black', dark: 'bg-accent-lime/20 text-accent-lime' },
  draft: { label: 'Draft', light: 'bg-black/10 text-black/70', dark: 'bg-white/10 text-white/70' },
  'needs-approval': { label: 'Needs Approval', light: 'bg-orange-200 text-orange-900', dark: 'bg-orange-500/20 text-orange-300' },
}

interface ContentCalendarProps {
  posts: ScheduledPost[]
  theme: 'light' | 'dark'
}

export function ContentCalendar({ posts, theme }: ContentCalendarProps) {
  const isDark = theme === 'dark'
  const borderClass = isDark ? 'border-white/10' : 'border-border'

  return (
    <div className="flex flex-col gap-3">
      {posts.map((post) => {
        const status = statusStyle[post.status]
        const badgeClass = isDark ? status.dark : status.light
        return (
          <div
            key={post.id}
            className={`flex flex-wrap items-center gap-4 rounded-2xl border p-4 ${borderClass}`}
          >
            <div className={`w-28 shrink-0 text-sm ${isDark ? 'text-white/60' : 'text-black/60'}`}>
              <p>{post.date}</p>
              <p className="text-xs opacity-70">{post.time}</p>
            </div>
            <span className="bg-brand-blue/10 text-brand-blue rounded-full px-2.5 py-1 text-xs">
              {platformLabel[post.platform]}
            </span>
            <p className="min-w-[200px] flex-1 text-sm">{post.title}</p>
            <span className={`rounded-full px-2.5 py-1 text-xs ${badgeClass}`}>
              {status.label}
            </span>
          </div>
        )
      })}
    </div>
  )
}
