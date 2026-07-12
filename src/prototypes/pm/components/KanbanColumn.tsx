import { useDroppable } from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import type { ColumnId, Task } from '../data'
import { BOTTLENECK_THRESHOLD } from '../data'
import { TaskCard } from './TaskCard'
import { BottleneckBadge } from './BottleneckBadge'

interface KanbanColumnProps {
  id: ColumnId
  title: string
  tasks: Task[]
  theme: 'light' | 'dark'
}

export function KanbanColumn({ id, title, tasks, theme }: KanbanColumnProps) {
  const isDark = theme === 'dark'
  const { setNodeRef, isOver } = useDroppable({ id })
  // Bottleneck detection only makes sense for work piling up mid-flight —
  // a full Done column is the goal, not a problem.
  const isBottlenecked = id === 'inProgress' && tasks.length > BOTTLENECK_THRESHOLD

  return (
    <div
      ref={setNodeRef}
      className={`flex min-h-[200px] flex-col gap-3 rounded-2xl border p-4 transition-colors ${
        isDark ? 'border-white/10' : 'border-border'
      } ${isOver ? (isDark ? 'bg-white/5' : 'bg-surface') : ''}`}
    >
      <div className="flex items-center justify-between">
        <p className={`text-sm font-normal ${isDark ? 'text-white/70' : 'text-black/70'}`}>
          {title} <span className="opacity-60">({tasks.length})</span>
        </p>
        {isBottlenecked && <BottleneckBadge />}
      </div>
      <SortableContext
        items={tasks.map((t) => t.id)}
        strategy={verticalListSortingStrategy}
      >
        <div className="flex flex-col gap-3">
          {tasks.map((task) => (
            <TaskCard key={task.id} task={task} theme={theme} />
          ))}
        </div>
      </SortableContext>
    </div>
  )
}
