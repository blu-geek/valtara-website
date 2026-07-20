import type { GuestHistoryEntry, Room } from '../data'

const tierStyle: Record<string, { light: string; dark: string }> = {
  Silver: { light: 'bg-black/10 text-black/70', dark: 'bg-white/10 text-white/70' },
  Gold: { light: 'bg-accent-lime/30 text-black', dark: 'bg-accent-lime/20 text-accent-lime' },
  Platinum: { light: 'bg-brand-blue/10 text-brand-blue', dark: 'bg-brand-blue/20 text-brand-blue' },
}

interface GuestDirectoryProps {
  currentGuests: Room[]
  pastGuests: GuestHistoryEntry[]
  theme: 'light' | 'dark'
}

export function GuestDirectory({ currentGuests, pastGuests, theme }: GuestDirectoryProps) {
  const isDark = theme === 'dark'
  const borderClass = isDark ? 'border-white/10' : 'border-border'
  const mutedText = isDark ? 'text-white/60' : 'text-black/60'

  return (
    <div className="flex flex-col gap-8">
      <div>
        <p className="mb-3 text-sm font-normal">Currently staying</p>
        <div className="flex flex-col gap-3">
          {currentGuests.map((room) => (
            <div
              key={room.id}
              className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-4 ${borderClass}`}
            >
              <div>
                <p className="text-sm">{room.guestName}</p>
                <p className={`text-xs ${mutedText}`}>Room {room.number}</p>
              </div>
              {room.loyaltyTier && (
                <span
                  className={`rounded-full px-2.5 py-1 text-xs ${
                    isDark ? tierStyle[room.loyaltyTier].dark : tierStyle[room.loyaltyTier].light
                  }`}
                >
                  {room.loyaltyTier}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      <div>
        <p className="mb-3 text-sm font-normal">Guest history</p>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[480px] border-collapse text-sm">
            <thead>
              <tr className={`border-b text-left ${borderClass}`}>
                <th className={`py-2 pr-4 font-normal ${mutedText}`}>Guest</th>
                <th className={`py-2 pr-4 font-normal ${mutedText}`}>Tier</th>
                <th className={`py-2 pr-4 text-right font-normal ${mutedText}`}>Total Stays</th>
                <th className={`py-2 text-right font-normal ${mutedText}`}>Last Stay</th>
              </tr>
            </thead>
            <tbody>
              {pastGuests.map((guest) => (
                <tr key={guest.guestName} className={`border-b ${borderClass}`}>
                  <td className="py-3 pr-4">{guest.guestName}</td>
                  <td className="py-3 pr-4">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs ${
                        isDark ? tierStyle[guest.loyaltyTier].dark : tierStyle[guest.loyaltyTier].light
                      }`}
                    >
                      {guest.loyaltyTier}
                    </span>
                  </td>
                  <td className="py-3 pr-4 text-right">{guest.totalStays}</td>
                  <td className={`py-3 text-right ${mutedText}`}>{guest.lastStay}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
