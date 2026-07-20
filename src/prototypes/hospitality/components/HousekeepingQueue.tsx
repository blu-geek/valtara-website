import { housekeepingNotes, housekeepingStaff, roomTypeLabel } from '../data'
import type { Room } from '../data'

interface HousekeepingQueueProps {
  rooms: Room[]
  onMarkClean: (roomId: string) => void
  theme: 'light' | 'dark'
}

export function HousekeepingQueue({ rooms, onMarkClean, theme }: HousekeepingQueueProps) {
  const isDark = theme === 'dark'
  const borderClass = isDark ? 'border-white/10' : 'border-border'
  const mutedText = isDark ? 'text-white/60' : 'text-black/60'

  if (rooms.length === 0) {
    return (
      <div className={`rounded-2xl border p-6 text-sm ${borderClass} ${mutedText}`}>
        No rooms currently need cleaning.
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-3">
      {rooms.map((room, index) => {
        const note = housekeepingNotes[room.number] ?? 'Standard turnover clean'
        const isDeepClean = note.toLowerCase().includes('deep clean')
        const assignedTo = housekeepingStaff[index % housekeepingStaff.length]

        return (
          <div
            key={room.id}
            className={`flex flex-wrap items-center justify-between gap-4 rounded-2xl border p-4 ${borderClass}`}
          >
            <div>
              <div className="flex items-center gap-2">
                <p className="text-sm">
                  Room {room.number} · {roomTypeLabel[room.roomType]}
                </p>
                {isDeepClean && (
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs ${
                      isDark ? 'bg-orange-500/20 text-orange-300' : 'bg-orange-200 text-orange-900'
                    }`}
                  >
                    High Priority
                  </span>
                )}
              </div>
              <p className={`mt-1 text-xs ${mutedText}`}>
                {note} · Assigned to {assignedTo}
              </p>
            </div>
            <button
              onClick={() => onMarkClean(room.id)}
              className="bg-brand-blue rounded-full px-4 py-2 text-sm text-white transition-colors hover:bg-accent-purple"
            >
              Mark Clean
            </button>
          </div>
        )
      })}
    </div>
  )
}
