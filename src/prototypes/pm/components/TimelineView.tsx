import { TODAY, assigneeNames } from '../data'
import type { Task } from '../data'

function daysUntil(dueDate: string): number {
  const diffMs = new Date(dueDate).getTime() - TODAY.getTime()
  return Math.round(diffMs / (1000 * 60 * 60 * 24))
}

interface TimelineViewProps {
  tasks: Task[]
  theme: 'light' | 'dark'
}

export function TimelineView({ tasks, theme }: TimelineViewProps) {
  const isDark = theme === 'dark'
  const borderClass = isDark ? 'border-white/10' : 'border-border'
  const mutedText = isDark ? 'text-white/60' : 'text-black/60'

  const withDates = tasks
    .filter((t): t is Task & { dueDate: string } => !!t.dueDate)
    .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())

  return (
    <div className="flex flex-col gap-3">
      {withDates.map((task) => {
        const days = daysUntil(task.dueDate)
        const isDone = task.columnId === 'done'
        const urgencyColor = isDone
          ? 'bg-black/20'
          : days < 0
            ? 'bg-red-500'
            : days <= 3
              ? 'bg-orange-400'
              : 'bg-brand-blue'
        const barWidth = Math.max(8, Math.min(100, 100 - days * 4))
        const dueLabel = isDone
          ? 'Done'
          : days < 0
            ? `${Math.abs(days)}d overdue`
            : days === 0
              ? 'Due today'
              : `Due in ${days}d`

        return (
          <div key={task.id} className={`rounded-2xl border p-4 ${borderClass}`}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm">{task.title}</p>
              <span className={`text-xs ${mutedText}`}>
                {assigneeNames[task.assignee] ?? task.assignee} · {dueLabel}
              </span>
            </div>
            <div className={`mt-3 h-1.5 w-full overflow-hidden rounded-full ${isDark ? 'bg-white/10' : 'bg-black/5'}`}>
              <div
                className={`h-full rounded-full ${urgencyColor}`}
                style={{ width: `${barWidth}%` }}
              />
            </div>
          </div>
        )
      })}
      {withDates.length === 0 && (
        <p className={`text-sm ${mutedText}`}>No tasks with due dates yet.</p>
      )}
    </div>
  )
}
