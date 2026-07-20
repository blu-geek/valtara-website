export type RoomStatus = 'available' | 'occupied' | 'cleaning'
export type RoomType = 'standard' | 'deluxe' | 'suite'
export type Demand = 'low' | 'medium' | 'high'

export interface Room {
  id: string
  number: string
  status: RoomStatus
  roomType: RoomType
  rate: number
  guestName?: string
  loyaltyTier?: 'Silver' | 'Gold' | 'Platinum'
}

export const statusOrder: RoomStatus[] = ['available', 'occupied', 'cleaning']

export const demandMultiplier: Record<Demand, number> = {
  low: 1.0,
  medium: 1.15,
  high: 1.35,
}

export const roomTypeLabel: Record<RoomType, string> = {
  standard: 'Standard',
  deluxe: 'Deluxe',
  suite: 'Suite',
}

export const seedRooms: Room[] = [
  { id: 'r101', number: '101', status: 'occupied', roomType: 'standard', rate: 149, guestName: 'M. Alvarez', loyaltyTier: 'Silver' },
  { id: 'r102', number: '102', status: 'available', roomType: 'standard', rate: 149 },
  { id: 'r103', number: '103', status: 'cleaning', roomType: 'standard', rate: 149 },
  { id: 'r104', number: '104', status: 'occupied', roomType: 'standard', rate: 149, guestName: 'D. Okafor', loyaltyTier: 'Gold' },
  { id: 'r105', number: '105', status: 'available', roomType: 'standard', rate: 149 },
  { id: 'r106', number: '106', status: 'available', roomType: 'standard', rate: 149 },
  { id: 'r201', number: '201', status: 'occupied', roomType: 'deluxe', rate: 219, guestName: 'S. Whitfield', loyaltyTier: 'Platinum' },
  { id: 'r202', number: '202', status: 'occupied', roomType: 'deluxe', rate: 219, guestName: 'K. Nguyen', loyaltyTier: 'Silver' },
  { id: 'r203', number: '203', status: 'cleaning', roomType: 'deluxe', rate: 219 },
  { id: 'r204', number: '204', status: 'available', roomType: 'deluxe', rate: 219 },
  { id: 'r205', number: '205', status: 'occupied', roomType: 'deluxe', rate: 219, guestName: 'R. Bianchi', loyaltyTier: 'Gold' },
  { id: 'r206', number: '206', status: 'available', roomType: 'deluxe', rate: 219 },
  { id: 'r301', number: '301', status: 'occupied', roomType: 'suite', rate: 329, guestName: 'T. Fournier', loyaltyTier: 'Platinum' },
  { id: 'r302', number: '302', status: 'available', roomType: 'suite', rate: 329 },
  { id: 'r303', number: '303', status: 'occupied', roomType: 'suite', rate: 329, guestName: 'L. Park', loyaltyTier: 'Gold' },
  { id: 'r304', number: '304', status: 'cleaning', roomType: 'suite', rate: 329 },
]

export interface ChartPoint {
  label: string
  value: number
}

// Fixed mock trend, independent of live room-status edits.
export const occupancyTrend: ChartPoint[] = [
  { label: 'Mon', value: 62 },
  { label: 'Tue', value: 58 },
  { label: 'Wed', value: 71 },
  { label: 'Thu', value: 75 },
  { label: 'Fri', value: 88 },
  { label: 'Sat', value: 95 },
  { label: 'Sun', value: 80 },
]

export interface GuestHistoryEntry {
  guestName: string
  loyaltyTier: 'Silver' | 'Gold' | 'Platinum'
  totalStays: number
  lastStay: string
}

// Past guests not currently checked in — combined with occupied rooms'
// guestName/loyaltyTier (seedRooms) to make the full guest directory.
export const pastGuests: GuestHistoryEntry[] = [
  { guestName: 'E. Cheng', loyaltyTier: 'Gold', totalStays: 5, lastStay: 'Jun 2, 2026' },
  { guestName: 'H. Okonkwo', loyaltyTier: 'Silver', totalStays: 2, lastStay: 'May 14, 2026' },
  { guestName: 'F. Ibarra', loyaltyTier: 'Platinum', totalStays: 11, lastStay: 'Jul 1, 2026' },
]

export type HousekeepingPriority = 'high' | 'normal'

export interface HousekeepingTask {
  roomNumber: string
  assignedTo: string
  priority: HousekeepingPriority
  note: string
}

export const housekeepingStaff = ['Priya S.', 'Marcus D.', 'Yuki T.']

export const housekeepingNotes: Record<string, string> = {
  '103': 'Standard turnover clean',
  '203': 'Deep clean requested — previous guest smoking complaint',
  '304': 'Standard turnover clean',
}

export interface Channel {
  name: string
  commissionPct: number
  roomsBooked: number
  avgNightlyRate: number
}

export const channels: Channel[] = [
  { name: 'Direct', commissionPct: 0, roomsBooked: 6, avgNightlyRate: 214 },
  { name: 'Booking.com', commissionPct: 15, roomsBooked: 4, avgNightlyRate: 198 },
  { name: 'Expedia', commissionPct: 18, roomsBooked: 2, avgNightlyRate: 205 },
  { name: 'Airbnb', commissionPct: 14, roomsBooked: 1, avgNightlyRate: 189 },
]

export interface UpcomingBooking {
  guestName: string
  roomType: RoomType
  checkInDate: string
}

export const upcomingBookings: UpcomingBooking[] = [
  { guestName: 'J. Castellano', roomType: 'deluxe', checkInDate: 'Jul 13, 2026' },
  { guestName: 'A. Reyes', roomType: 'standard', checkInDate: 'Jul 13, 2026' },
  { guestName: 'M. Sørensen', roomType: 'suite', checkInDate: 'Jul 14, 2026' },
  { guestName: 'P. Adeyemi', roomType: 'standard', checkInDate: 'Jul 15, 2026' },
  { guestName: 'C. Dubois', roomType: 'deluxe', checkInDate: 'Jul 16, 2026' },
]
