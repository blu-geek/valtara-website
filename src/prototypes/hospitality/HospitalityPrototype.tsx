import { useMemo, useState } from 'react'
import { Container } from '../../components/Container'
import { useMeta } from '../../hooks/useMeta'
import {
  channels,
  demandMultiplier,
  occupancyTrend,
  pastGuests,
  roomTypeLabel,
  seedRooms,
  statusOrder,
  upcomingBookings,
} from './data'
import type { Demand, Room, RoomType } from './data'
import { ThemeToggle } from './components/ThemeToggle'
import { Sidebar } from './components/Sidebar'
import { StatTile } from './components/StatTile'
import { RoomTile } from './components/RoomTile'
import { DemandPricingPanel } from './components/DemandPricingPanel'
import { OccupancyTrendChart } from './components/OccupancyTrendChart'
import { RevenueByRoomTypeChart } from './components/RevenueByRoomTypeChart'
import { UpcomingBookingsPanel } from './components/UpcomingBookingsPanel'
import { GuestDirectory } from './components/GuestDirectory'
import { HousekeepingQueue } from './components/HousekeepingQueue'
import { ChannelsPanel } from './components/ChannelsPanel'

const sidebarItems = [
  { id: 'rooms', label: 'Rooms', icon: '🛏️' },
  { id: 'analytics', label: 'Analytics', icon: '📊' },
  { id: 'guests', label: 'Guests', icon: '🧳' },
  { id: 'housekeeping', label: 'Housekeeping', icon: '🧹' },
  { id: 'channels', label: 'Channels', icon: '🔗' },
]

export function HospitalityPrototype() {
  useMeta({
    title: 'Valt Hospitality Suite — Live Prototype | Valtara AI',
    description:
      'Interactive prototype of Valt Hospitality Suite, a property management dashboard with dynamic pricing and occupancy analytics. Demo data — not a live product.',
    robots: 'noindex, follow',
    canonicalPath: '/suites/hospitality',
  })

  const [rooms, setRooms] = useState<Room[]>(seedRooms)
  const [demand, setDemand] = useState<Demand>('medium')
  const [activeTab, setActiveTab] = useState('rooms')
  const [theme, setTheme] = useState<'light' | 'dark'>('light')
  const isDark = theme === 'dark'
  const borderClass = isDark ? 'border-white/10' : 'border-border'

  const multiplier = demandMultiplier[demand]

  function displayRate(room: Room) {
    return Math.round(room.rate * multiplier)
  }

  function handleRoomClick(id: string) {
    setRooms((prev) =>
      prev.map((r) => {
        if (r.id !== id) return r
        const currentIndex = statusOrder.indexOf(r.status)
        const nextStatus = statusOrder[(currentIndex + 1) % statusOrder.length]
        return { ...r, status: nextStatus }
      }),
    )
  }

  function handleMarkClean(id: string) {
    setRooms((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: 'available' } : r)),
    )
  }

  const occupiedRooms = useMemo(() => rooms.filter((r) => r.status === 'occupied'), [rooms])
  const cleaningRooms = useMemo(() => rooms.filter((r) => r.status === 'cleaning'), [rooms])
  const occupancyPct = Math.round((occupiedRooms.length / rooms.length) * 100)
  const estRevenueToday = occupiedRooms.reduce((sum, r) => sum + displayRate(r), 0)
  const avgDailyRate = occupiedRooms.length
    ? Math.round(estRevenueToday / occupiedRooms.length)
    : 0

  const revenueByRoomType = useMemo(() => {
    const byType = new Map<RoomType, number>()
    for (const room of occupiedRooms) {
      byType.set(room.roomType, (byType.get(room.roomType) ?? 0) + displayRate(room))
    }
    return Array.from(byType.entries()).map(([type, value]) => ({
      label: roomTypeLabel[type],
      value,
    }))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [occupiedRooms, multiplier])

  return (
    <div className={isDark ? 'bg-black text-white' : 'bg-white text-black'}>
      <div className="mx-auto flex max-w-[1440px] flex-col sm:flex-row">
        <Sidebar items={sidebarItems} active={activeTab} onChange={setActiveTab} theme={theme} />

        <div className="min-w-0 flex-1">
          <Container className="py-10 sm:py-16">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-brand-blue text-sm tracking-wide uppercase">
                  Hospitality Management
                </p>
                <h1 className="mt-2 font-heading text-4xl">Valt Hospitality Suite</h1>
                <p className={`mt-2 max-w-xl text-sm ${isDark ? 'text-white/60' : 'text-black/60'}`}>
                  Personalized guest experiences, intelligent resource allocation,
                  and dynamic pricing that responds to demand in real time.
                </p>
              </div>
              <ThemeToggle theme={theme} onToggle={() => setTheme(isDark ? 'light' : 'dark')} />
            </div>

            {activeTab === 'rooms' && (
              <div className="mt-8 flex flex-col gap-6">
                <DemandPricingPanel demand={demand} onChange={setDemand} theme={theme} />
                <div className="grid gap-4 sm:grid-cols-3">
                  <StatTile label="Occupancy" value={`${occupancyPct}%`} theme={theme} />
                  <StatTile
                    label="Occupied Rooms"
                    value={`${occupiedRooms.length} / ${rooms.length}`}
                    theme={theme}
                  />
                  <StatTile
                    label="Est. Revenue Today"
                    value={`$${estRevenueToday.toLocaleString()}`}
                    theme={theme}
                  />
                </div>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {rooms.map((room) => (
                    <RoomTile
                      key={room.id}
                      room={room}
                      displayRate={displayRate(room)}
                      onClick={() => handleRoomClick(room.id)}
                      theme={theme}
                    />
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'analytics' && (
              <div className="mt-8 flex flex-col gap-8">
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  <StatTile label="Occupancy" value={`${occupancyPct}%`} theme={theme} />
                  <StatTile
                    label="Occupied Rooms"
                    value={`${occupiedRooms.length} / ${rooms.length}`}
                    theme={theme}
                  />
                  <StatTile
                    label="Est. Revenue Today"
                    value={`$${estRevenueToday.toLocaleString()}`}
                    theme={theme}
                  />
                  <StatTile label="Avg. Daily Rate" value={`$${avgDailyRate}`} theme={theme} />
                </div>
                <div className="grid gap-8 lg:grid-cols-2">
                  <div className={`rounded-2xl border p-6 ${borderClass}`}>
                    <p className="mb-4 text-sm font-normal">Occupancy trend (7 days)</p>
                    <OccupancyTrendChart data={occupancyTrend} theme={theme} />
                  </div>
                  <div className={`rounded-2xl border p-6 ${borderClass}`}>
                    <p className="mb-4 text-sm font-normal">Revenue by room type</p>
                    {revenueByRoomType.length > 0 ? (
                      <RevenueByRoomTypeChart data={revenueByRoomType} theme={theme} />
                    ) : (
                      <p className={isDark ? 'text-white/50' : 'text-black/50'}>
                        No occupied rooms right now.
                      </p>
                    )}
                  </div>
                </div>
                <div className={`rounded-2xl border p-6 ${borderClass}`}>
                  <p className="mb-4 text-sm font-normal">Upcoming Check-ins</p>
                  <UpcomingBookingsPanel bookings={upcomingBookings} theme={theme} />
                </div>
              </div>
            )}

            {activeTab === 'guests' && (
              <div className="mt-8">
                <GuestDirectory
                  currentGuests={occupiedRooms}
                  pastGuests={pastGuests}
                  theme={theme}
                />
              </div>
            )}

            {activeTab === 'housekeeping' && (
              <div className="mt-8">
                <p className={`mb-4 text-sm ${isDark ? 'text-white/60' : 'text-black/60'}`}>
                  Rooms currently in cleaning status — mark clean to return them to availability.
                </p>
                <HousekeepingQueue
                  rooms={cleaningRooms}
                  onMarkClean={handleMarkClean}
                  theme={theme}
                />
              </div>
            )}

            {activeTab === 'channels' && (
              <div className="mt-8">
                <p className={`mb-4 text-sm ${isDark ? 'text-white/60' : 'text-black/60'}`}>
                  Where today's bookings came from, and what each channel costs.
                </p>
                <ChannelsPanel channels={channels} theme={theme} />
              </div>
            )}
          </Container>
        </div>
      </div>
    </div>
  )
}
