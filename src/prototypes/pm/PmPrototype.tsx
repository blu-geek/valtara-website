import { useMemo, useState } from 'react'
import {
  DndContext,
  PointerSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import type { DragEndEvent } from '@dnd-kit/core'
import { sortableKeyboardCoordinates } from '@dnd-kit/sortable'
import { Container } from '../../components/Container'
import { useMeta } from '../../hooks/useMeta'
import {
  BOTTLENECK_THRESHOLD,
  columnMeta,
  completionTrend,
  seedTasks,
} from './data'
import type { ColumnId, Task } from './data'
import { ThemeToggle } from './components/ThemeToggle'
import { TabNav } from './components/TabNav'
import { KanbanColumn } from './components/KanbanColumn'
import { AddTaskForm } from './components/AddTaskForm'
import { RecommendationBanner } from './components/RecommendationBanner'
import { CompletionTrendChart } from './components/CompletionTrendChart'
import { WorkloadChart } from './components/WorkloadChart'
import { PriorityBreakdown } from './components/PriorityBreakdown'

const KpiTile = ({
  label,
  value,
  theme,
}: {
  label: string
  value: string
  theme: 'light' | 'dark'
}) => {
  const isDark = theme === 'dark'
  return (
    <div
      className={`rounded-2xl border p-6 ${
        isDark ? 'border-white/10 bg-white/5' : 'border-border bg-white'
      }`}
    >
      <p className={`text-sm ${isDark ? 'text-white/60' : 'text-black/60'}`}>{label}</p>
      <p className="mt-2 font-heading text-3xl">{value}</p>
    </div>
  )
}

export function PmPrototype() {
  useMeta({
    title: 'Valt PM Suite — Live Prototype | Valtara AI',
    description:
      'Interactive prototype of Valt PM Suite, a project management board with bottleneck detection and resource-allocation insights. Demo data — not a live product.',
    robots: 'noindex, follow',
    canonicalPath: '/suites/pm',
  })

  const [tasks, setTasks] = useState<Task[]>(seedTasks)
  const [activeTab, setActiveTab] = useState<'board' | 'overview'>('board')
  const [theme, setTheme] = useState<'light' | 'dark'>('light')
  const isDark = theme === 'dark'

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  )

  const tasksByColumn = useMemo(() => {
    const map: Record<ColumnId, Task[]> = { todo: [], inProgress: [], done: [] }
    for (const task of tasks) map[task.columnId].push(task)
    return map
  }, [tasks])

  const isBottlenecked = tasksByColumn.inProgress.length > BOTTLENECK_THRESHOLD

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event
    if (!over) return

    const activeTask = tasks.find((t) => t.id === active.id)
    if (!activeTask) return

    // `over.id` is either a column id (dropped on empty space in a column)
    // or another task's id (dropped on/near a card) — resolve to a column.
    const overTask = tasks.find((t) => t.id === over.id)
    const targetColumn = (overTask?.columnId ?? over.id) as ColumnId
    if (!columnMeta.some((c) => c.id === targetColumn)) return
    if (targetColumn === activeTask.columnId) return

    setTasks((prev) =>
      prev.map((t) => (t.id === active.id ? { ...t, columnId: targetColumn } : t)),
    )
  }

  function handleAddTask(title: string) {
    setTasks((prev) => [
      ...prev,
      {
        id: `task-${Date.now()}`,
        title,
        columnId: 'todo',
        priority: 'medium',
        assignee: '—',
      },
    ])
  }

  // Overview tab derivations
  const totalTasks = tasks.length
  const completionRatePct = totalTasks
    ? Math.round((tasksByColumn.done.length / totalTasks) * 100)
    : 0
  const overdueCount = tasks.filter(
    (t) => t.dueDate && t.columnId !== 'done' && new Date(t.dueDate) < new Date(),
  ).length
  const avgCycleTimeDays = 3.4 // fixed mock — no real historical timestamps in a demo

  const workloadData = useMemo(() => {
    const byAssignee = new Map<string, number>()
    for (const task of tasks) {
      if (task.assignee === '—') continue
      byAssignee.set(task.assignee, (byAssignee.get(task.assignee) ?? 0) + 1)
    }
    return Array.from(byAssignee.entries()).map(([label, value]) => ({ label, value }))
  }, [tasks])

  const priorityData = useMemo(() => {
    const counts = { high: 0, medium: 0, low: 0 }
    for (const task of tasks) counts[task.priority]++
    const max = Math.max(counts.high, counts.medium, counts.low, 1)
    return [
      { label: 'High', value: counts.high, max },
      { label: 'Medium', value: counts.medium, max },
      { label: 'Low', value: counts.low, max },
    ]
  }, [tasks])

  return (
    <div className={isDark ? 'bg-black text-white' : 'bg-white text-black'}>
      <Container className="py-16">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-sm tracking-wide text-brand-blue uppercase">
              Project Management
            </p>
            <h1 className="mt-2 font-heading text-4xl">Valt PM Suite</h1>
            <p className={`mt-2 max-w-xl text-sm ${isDark ? 'text-white/60' : 'text-black/60'}`}>
              Predictive resource allocation, automatic bottleneck detection,
              and real-time progress tracking for every project.
            </p>
          </div>
          <ThemeToggle theme={theme} onToggle={() => setTheme(isDark ? 'light' : 'dark')} />
        </div>

        <div className="mt-8">
          <TabNav
            tabs={[
              { id: 'board', label: 'Board' },
              { id: 'overview', label: 'Overview' },
            ]}
            active={activeTab}
            onChange={(id) => setActiveTab(id as 'board' | 'overview')}
            theme={theme}
          />
        </div>

        {activeTab === 'board' ? (
          <div className="mt-8 flex flex-col gap-6">
            <RecommendationBanner isBottlenecked={isBottlenecked} theme={theme} />
            <AddTaskForm onAdd={handleAddTask} theme={theme} />
            <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
              <div className="grid gap-6 md:grid-cols-3">
                {columnMeta.map((col) => (
                  <KanbanColumn
                    key={col.id}
                    id={col.id}
                    title={col.title}
                    tasks={tasksByColumn[col.id]}
                    theme={theme}
                  />
                ))}
              </div>
            </DndContext>
            <p className={`text-sm ${isDark ? 'text-white/50' : 'text-black/50'}`}>
              {tasksByColumn.todo.length} To Do · {tasksByColumn.inProgress.length} In
              Progress · {tasksByColumn.done.length} Done · {completionRatePct}% complete
            </p>
          </div>
        ) : (
          <div className="mt-8 flex flex-col gap-8">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <KpiTile label="Total Tasks" value={String(totalTasks)} theme={theme} />
              <KpiTile
                label="Completion Rate"
                value={`${completionRatePct}%`}
                theme={theme}
              />
              <KpiTile label="Overdue Tasks" value={String(overdueCount)} theme={theme} />
              <KpiTile
                label="Avg. Cycle Time"
                value={`${avgCycleTimeDays}d`}
                theme={theme}
              />
            </div>
            <div className="grid gap-8 lg:grid-cols-2">
              <div
                className={`rounded-2xl border p-6 ${isDark ? 'border-white/10' : 'border-border'}`}
              >
                <p className="mb-4 text-sm font-normal">Tasks completed per day</p>
                <CompletionTrendChart data={completionTrend} theme={theme} />
              </div>
              <div
                className={`rounded-2xl border p-6 ${isDark ? 'border-white/10' : 'border-border'}`}
              >
                <p className="mb-4 text-sm font-normal">
                  Workload by assignee (resource allocation)
                </p>
                {workloadData.length > 0 ? (
                  <WorkloadChart data={workloadData} theme={theme} />
                ) : (
                  <p className={isDark ? 'text-white/50' : 'text-black/50'}>
                    No assigned tasks yet.
                  </p>
                )}
              </div>
            </div>
            <div
              className={`rounded-2xl border p-6 ${isDark ? 'border-white/10' : 'border-border'}`}
            >
              <p className="mb-4 text-sm font-normal">Tasks by priority</p>
              <PriorityBreakdown data={priorityData} theme={theme} />
            </div>
          </div>
        )}
      </Container>
    </div>
  )
}
