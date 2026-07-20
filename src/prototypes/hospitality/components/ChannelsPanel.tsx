import type { Channel } from '../data'

interface ChannelsPanelProps {
  channels: Channel[]
  theme: 'light' | 'dark'
}

export function ChannelsPanel({ channels, theme }: ChannelsPanelProps) {
  const isDark = theme === 'dark'
  const borderClass = isDark ? 'border-white/10' : 'border-border'
  const mutedText = isDark ? 'text-white/60' : 'text-black/60'
  const totalRooms = channels.reduce((sum, c) => sum + c.roomsBooked, 0)

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[560px] border-collapse text-sm">
        <thead>
          <tr className={`border-b text-left ${borderClass}`}>
            <th className={`py-2 pr-4 font-normal ${mutedText}`}>Channel</th>
            <th className={`py-2 pr-4 text-right font-normal ${mutedText}`}>Commission</th>
            <th className={`py-2 pr-4 text-right font-normal ${mutedText}`}>Rooms Booked</th>
            <th className={`py-2 pr-4 text-right font-normal ${mutedText}`}>Avg. Nightly Rate</th>
            <th className={`py-2 text-right font-normal ${mutedText}`}>Share</th>
          </tr>
        </thead>
        <tbody>
          {channels.map((channel) => (
            <tr key={channel.name} className={`border-b ${borderClass}`}>
              <td className="py-3 pr-4">{channel.name}</td>
              <td className="py-3 pr-4 text-right">
                {channel.commissionPct === 0 ? '—' : `${channel.commissionPct}%`}
              </td>
              <td className="py-3 pr-4 text-right">{channel.roomsBooked}</td>
              <td className="py-3 pr-4 text-right">${channel.avgNightlyRate}</td>
              <td className={`py-3 text-right ${mutedText}`}>
                {Math.round((channel.roomsBooked / totalRooms) * 100)}%
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
