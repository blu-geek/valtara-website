export type ColumnId = 'todo' | 'inProgress' | 'done'
export type Priority = 'high' | 'medium' | 'low'

export interface Task {
  id: string
  title: string
  columnId: ColumnId
  priority: Priority
  assignee: string // initials, e.g. "JT"
  dueDate?: string // ISO date; used to compute the Overview tab's Overdue count
}

export const columnMeta: { id: ColumnId; title: string }[] = [
  { id: 'todo', title: 'To Do' },
  { id: 'inProgress', title: 'In Progress' },
  { id: 'done', title: 'Done' },
]

export const BOTTLENECK_THRESHOLD = 3

// Fixed reference "today" — a demo with mock dates needs a stable anchor
// for overdue/due-soon framing rather than drifting with the real clock.
export const TODAY = new Date('2026-07-20')

export const assigneeNames: Record<string, string> = {
  JT: 'Jordan Tate',
  AM: 'Amara Musa',
  RC: 'Riya Chandran',
  CM: 'Chidi Momoh',
}

export const seedTasks: Task[] = [
  { id: 't1', title: 'Define Q3 roadmap milestones', columnId: 'todo', priority: 'high', assignee: 'JT', dueDate: '2026-07-24' },
  { id: 't2', title: 'Audit vendor contracts', columnId: 'todo', priority: 'low', assignee: 'AM', dueDate: '2026-07-28' },
  { id: 't3', title: 'Prep client onboarding deck', columnId: 'todo', priority: 'medium', assignee: 'RC', dueDate: '2026-07-26' },
  { id: 't4', title: 'Draft stakeholder update', columnId: 'inProgress', priority: 'medium', assignee: 'JT', dueDate: '2026-07-09' },
  { id: 't5', title: 'Resolve resourcing conflict — Team Atlas', columnId: 'inProgress', priority: 'high', assignee: 'CM', dueDate: '2026-07-10' },
  { id: 't6', title: 'Migrate staging environment', columnId: 'inProgress', priority: 'high', assignee: 'AM', dueDate: '2026-07-18' },
  { id: 't7', title: 'QA pass on release candidate', columnId: 'inProgress', priority: 'medium', assignee: 'RC', dueDate: '2026-07-22' },
  { id: 't8', title: 'Finalize sprint 14 retro', columnId: 'done', priority: 'low', assignee: 'JT' },
  { id: 't9', title: 'Ship dashboard v2 to staging', columnId: 'done', priority: 'medium', assignee: 'CM' },
  { id: 't10', title: 'Close out vendor RFP', columnId: 'done', priority: 'low', assignee: 'AM' },
]

export interface ChartPoint {
  label: string
  value: number
}

// Fixed mock trend, independent of live task edits (a single-session demo
// has no real historical data to derive this from).
export const completionTrend: ChartPoint[] = [
  { label: 'Mon', value: 3 },
  { label: 'Tue', value: 5 },
  { label: 'Wed', value: 2 },
  { label: 'Thu', value: 6 },
  { label: 'Fri', value: 4 },
  { label: 'Sat', value: 1 },
  { label: 'Sun', value: 2 },
]
