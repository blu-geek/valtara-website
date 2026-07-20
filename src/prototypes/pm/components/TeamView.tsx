import { assigneeNames } from '../data'
import type { Task } from '../data'

interface TeamViewProps {
  tasks: Task[]
  theme: 'light' | 'dark'
}

export function TeamView({ tasks, theme }: TeamViewProps) {
  const isDark = theme === 'dark'
  const borderClass = isDark ? 'border-white/10' : 'border-border'
  const mutedText = isDark ? 'text-white/60' : 'text-black/60'

  const members = Object.keys(assigneeNames).map((initials) => {
    const assigned = tasks.filter((t) => t.assignee === initials)
    return {
      initials,
      name: assigneeNames[initials],
      todo: assigned.filter((t) => t.columnId === 'todo').length,
      inProgress: assigned.filter((t) => t.columnId === 'inProgress').length,
      done: assigned.filter((t) => t.columnId === 'done').length,
      total: assigned.length,
    }
  })
  const maxTotal = Math.max(...members.map((m) => m.total), 1)

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {members.map((member) => (
        <div key={member.initials} className={`rounded-2xl border p-6 ${borderClass}`}>
          <div className="flex items-center gap-3">
            <span
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm ${
                isDark ? 'bg-white/10' : 'bg-surface'
              }`}
            >
              {member.initials}
            </span>
            <div>
              <p className="font-heading text-base">{member.name}</p>
              <p className={`text-xs ${mutedText}`}>{member.total} active tasks</p>
            </div>
          </div>
          <div className={`mt-4 h-2 w-full overflow-hidden rounded-full ${isDark ? 'bg-white/10' : 'bg-black/5'}`}>
            <div
              className="bg-brand-blue h-full rounded-full"
              style={{ width: `${(member.total / maxTotal) * 100}%` }}
            />
          </div>
          <div className="mt-4 flex gap-4 text-xs">
            <span className={mutedText}>{member.todo} To Do</span>
            <span className={mutedText}>{member.inProgress} In Progress</span>
            <span className={mutedText}>{member.done} Done</span>
          </div>
        </div>
      ))}
    </div>
  )
}
