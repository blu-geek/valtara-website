import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import type { Task } from '../data'

interface TaskCardProps {
  task: Task
  theme: 'light' | 'dark'
}

const priorityClasses: Record<Task['priority'], string> = {
  high: 'bg-red-500/10 text-red-600',
  medium: 'bg-brand-blue/10 text-brand-blue',
  low: 'bg-black/5 text-black/50',
}

const priorityClassesDark: Record<Task['priority'], string> = {
  high: 'bg-red-500/20 text-red-300',
  medium: 'bg-brand-blue/20 text-brand-blue',
  low: 'bg-white/10 text-white/60',
}

export function TaskCard({ task, theme }: TaskCardProps) {
  const isDark = theme === 'dark'
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: task.id, data: { columnId: task.columnId } })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={`cursor-grab touch-none rounded-xl border p-4 active:cursor-grabbing ${
        isDark ? 'border-white/10 bg-white/5' : 'border-border bg-white'
      }`}
    >
      <p className={isDark ? 'text-white/90' : 'text-black/90'}>{task.title}</p>
      <div className="mt-3 flex items-center justify-between">
        <span
          className={`rounded-full px-2 py-0.5 text-xs capitalize ${
            isDark ? priorityClassesDark[task.priority] : priorityClasses[task.priority]
          }`}
        >
          {task.priority}
        </span>
        <span
          className={`flex h-6 w-6 items-center justify-center rounded-full text-[10px] ${
            isDark ? 'bg-white/10 text-white/70' : 'bg-surface text-black/70'
          }`}
        >
          {task.assignee}
        </span>
      </div>
    </div>
  )
}
