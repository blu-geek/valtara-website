import { roomTypeLabel } from '../data'
import type { UpcomingBooking } from '../data'

interface UpcomingBookingsPanelProps {
  bookings: UpcomingBooking[]
  theme: 'light' | 'dark'
}

export function UpcomingBookingsPanel({ bookings, theme }: UpcomingBookingsPanelProps) {
  const isDark = theme === 'dark'
  const borderClass = isDark ? 'border-white/10' : 'border-border'

  return (
    <ul className="flex flex-col">
      {bookings.map((b, i) => (
        <li
          key={`${b.guestName}-${i}`}
          className={`flex items-center justify-between py-3 text-sm ${
            i < bookings.length - 1 ? `border-b ${borderClass}` : ''
          }`}
        >
          <span className={isDark ? 'text-white/90' : 'text-black/90'}>
            {b.guestName}
          </span>
          <span className={isDark ? 'text-white/50' : 'text-black/50'}>
            {roomTypeLabel[b.roomType]}
          </span>
          <span className={isDark ? 'text-white/50' : 'text-black/50'}>
            {b.checkInDate}
          </span>
        </li>
      ))}
    </ul>
  )
}
