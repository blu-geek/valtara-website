import { useMemo, useState } from 'react'
import { Container } from '../../components/Container'
import { useMeta } from '../../hooks/useMeta'
import {
  demandMultiplier,
  occupancyTrend,
  roomTypeLabel,
  seedRooms,
  statusOrder,
  upcomingBookings,
} from './data'
import type { Demand, Room, RoomType } from './data'
import { ThemeToggle } from './components/ThemeToggle'
import { TabNav } from './components/TabNav'
import { StatTile } from './components/StatTile'
import { RoomTile } from './components/RoomTile'
import { DemandPricingPanel } from './components/DemandPricingPanel'
import { OccupancyTrendChart } from './components/OccupancyTrendChart'
import { RevenueByRoomTypeChart } from './components/RevenueByRoomTypeChart'
import { UpcomingBookingsPanel } from './components/UpcomingBookingsPanel'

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
  const [activeTab, setActiveTab] = useState<'rooms' | 'analytics'>('rooms')
  const [theme, setTheme] = useState<'light' | 'dark'>('light')
  const isDark = theme === 'dark'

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

  const occupiedRooms = useMemo(() => rooms.filter((r) => r.status === 'occupied'), [rooms])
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
      <Container className="py-16">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-sm tracking-wide text-brand-blue uppercase">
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

        <div className="mt-8">
          <TabNav
            tabs={[
              { id: 'rooms', label: 'Rooms' },
              { id: 'analytics', label: 'Analytics' },
            ]}
            active={activeTab}
            onChange={(id) => setActiveTab(id as 'rooms' | 'analytics')}
            theme={theme}
          />
        </div>

        {activeTab === 'rooms' ? (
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
        ) : (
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
              <div
                className={`rounded-2xl border p-6 ${isDark ? 'border-white/10' : 'border-border'}`}
              >
                <p className="mb-4 text-sm font-normal">Occupancy trend (7 days)</p>
                <OccupancyTrendChart data={occupancyTrend} theme={theme} />
              </div>
              <div
                className={`rounded-2xl border p-6 ${isDark ? 'border-white/10' : 'border-border'}`}
              >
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
            <div
              className={`rounded-2xl border p-6 ${isDark ? 'border-white/10' : 'border-border'}`}
            >
              <p className="mb-4 text-sm font-normal">Upcoming Check-ins</p>
              <UpcomingBookingsPanel bookings={upcomingBookings} theme={theme} />
            </div>
          </div>
        )}
      </Container>
    </div>
  )
}
