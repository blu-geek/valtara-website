import { useState } from 'react'
import type { FormEvent } from 'react'

interface AddTaskFormProps {
  onAdd: (title: string) => void
  theme: 'light' | 'dark'
}

export function AddTaskForm({ onAdd, theme }: AddTaskFormProps) {
  const [title, setTitle] = useState('')
  const isDark = theme === 'dark'

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const trimmed = title.trim()
    if (!trimmed) return
    onAdd(trimmed)
    setTitle('')
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <label htmlFor="new-task-title" className="sr-only">
        New task title
      </label>
      <input
        id="new-task-title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Add a task to To Do…"
        className={`flex-1 rounded-full border px-4 py-2 text-sm focus:ring-2 focus:ring-brand-blue focus:outline-none ${
          isDark
            ? 'border-white/15 bg-white/5 text-white placeholder:text-white/40'
            : 'border-border bg-white text-black placeholder:text-black/40'
        }`}
      />
      <button
        type="submit"
        className="rounded-full bg-brand-blue px-5 py-2 text-sm text-white transition-colors hover:bg-brand-blue/90"
      >
        Add
      </button>
    </form>
  )
}
