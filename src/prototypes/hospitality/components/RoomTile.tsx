import { roomTypeLabel } from '../data'
import type { Room } from '../data'

interface RoomTileProps {
  room: Room
  displayRate: number
  onClick: () => void
  theme: 'light' | 'dark'
}

const statusClasses = {
  light: {
    available: 'border-border bg-white',
    occupied: 'border-brand-blue bg-brand-blue/10',
    cleaning: 'border-accent-lime bg-accent-lime/20',
  },
  dark: {
    available: 'border-white/10 bg-white/5',
    occupied: 'border-brand-blue bg-brand-blue/20',
    cleaning: 'border-accent-lime bg-accent-lime/10',
  },
}

const statusLabel = {
  available: 'Available',
  occupied: 'Occupied',
  cleaning: 'Cleaning',
}

export function RoomTile({ room, displayRate, onClick, theme }: RoomTileProps) {
  const isDark = theme === 'dark'
  const classes = statusClasses[isDark ? 'dark' : 'light'][room.status]

  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-start rounded-2xl border p-4 text-left transition-shadow hover:shadow-md ${classes}`}
    >
      <div className="flex w-full items-center justify-between">
        <span className="font-heading text-lg">{room.number}</span>
        <span className={`text-xs ${isDark ? 'text-white/50' : 'text-black/50'}`}>
          {roomTypeLabel[room.roomType]}
        </span>
      </div>
      <span
        className={`mt-2 text-xs ${
          room.status === 'available'
            ? isDark
              ? 'text-white/60'
              : 'text-black/60'
            : 'text-brand-blue'
        }`}
      >
        {statusLabel[room.status]}
      </span>
      {room.status === 'occupied' && room.guestName && (
        <p className={`mt-2 text-xs ${isDark ? 'text-white/70' : 'text-black/70'}`}>
          {room.guestName}
          {room.loyaltyTier && (
            <span className="ml-1 rounded-full bg-accent-lime/30 px-1.5 py-0.5 text-[10px]">
              {room.loyaltyTier}
            </span>
          )}
        </p>
      )}
      <span className={`mt-2 text-sm ${isDark ? 'text-white/80' : 'text-black/80'}`}>
        ${displayRate}
        <span className={isDark ? 'text-white/40' : 'text-black/40'}>/night</span>
      </span>
    </button>
  )
}
