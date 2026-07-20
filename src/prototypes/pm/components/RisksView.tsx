import { TODAY, assigneeNames } from '../data'
import type { Task } from '../data'

interface Risk {
  task: Task
  reason: string
}

function getRisks(tasks: Task[]): Risk[] {
  const risks: Risk[] = []
  for (const task of tasks) {
    if (task.columnId === 'done') continue
    const isOverdue = task.dueDate && new Date(task.dueDate) < TODAY
    if (isOverdue) {
      risks.push({ task, reason: 'Overdue' })
    } else if (task.priority === 'high' && task.columnId === 'inProgress') {
      risks.push({ task, reason: 'High priority, in progress' })
    }
  }
  return risks
}

interface RisksViewProps {
  tasks: Task[]
  theme: 'light' | 'dark'
}

export function RisksView({ tasks, theme }: RisksViewProps) {
  const isDark = theme === 'dark'
  const borderClass = isDark ? 'border-white/10' : 'border-border'
  const mutedText = isDark ? 'text-white/60' : 'text-black/60'
  const risks = getRisks(tasks)

  if (risks.length === 0) {
    return (
      <div className={`rounded-2xl border p-6 text-sm ${borderClass} ${mutedText}`}>
        No flagged risks right now — nothing overdue or stuck on a high-priority task.
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-3">
      {risks.map(({ task, reason }) => (
        <div
          key={task.id}
          className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-4 ${
            reason === 'Overdue'
              ? isDark
                ? 'border-red-500/30 bg-red-500/10'
                : 'border-red-200 bg-red-50'
              : borderClass
          }`}
        >
          <div>
            <p className="text-sm">{task.title}</p>
            <p className={`mt-1 text-xs ${mutedText}`}>
              {assigneeNames[task.assignee] ?? task.assignee}
              {task.dueDate ? ` · Due ${task.dueDate}` : ''}
            </p>
          </div>
          <span
            className={`shrink-0 rounded-full px-2.5 py-1 text-xs ${
              reason === 'Overdue'
                ? 'bg-red-500 text-white'
                : isDark
                  ? 'bg-orange-500/20 text-orange-300'
                  : 'bg-orange-200 text-orange-900'
            }`}
          >
            {reason}
          </span>
        </div>
      ))}
    </div>
  )
}
