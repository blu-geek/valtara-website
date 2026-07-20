import type { Campaign } from '../data'

const statusStyle: Record<Campaign['status'], { label: string; light: string; dark: string }> = {
  active: { label: 'Active', light: 'bg-accent-lime/30 text-black', dark: 'bg-accent-lime/20 text-accent-lime' },
  scheduled: { label: 'Scheduled', light: 'bg-brand-blue/10 text-brand-blue', dark: 'bg-brand-blue/20 text-brand-blue' },
  completed: { label: 'Completed', light: 'bg-black/10 text-black/70', dark: 'bg-white/10 text-white/70' },
}

interface CampaignsPanelProps {
  campaigns: Campaign[]
  theme: 'light' | 'dark'
}

export function CampaignsPanel({ campaigns, theme }: CampaignsPanelProps) {
  const isDark = theme === 'dark'
  const borderClass = isDark ? 'border-white/10' : 'border-border'
  const mutedText = isDark ? 'text-white/60' : 'text-black/60'

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {campaigns.map((campaign) => {
        const status = statusStyle[campaign.status]
        return (
          <div key={campaign.id} className={`rounded-2xl border p-6 ${borderClass}`}>
            <div className="flex items-start justify-between gap-3">
              <p className="font-heading text-lg">{campaign.name}</p>
              <span
                className={`shrink-0 rounded-full px-2.5 py-1 text-xs ${isDark ? status.dark : status.light}`}
              >
                {status.label}
              </span>
            </div>
            <p className={`mt-1 text-xs ${mutedText}`}>Started {campaign.startDate}</p>
            <div className="mt-4 grid grid-cols-3 gap-3 text-sm">
              <div>
                <p className={mutedText}>Posts</p>
                <p className="font-heading text-xl">{campaign.posts}</p>
              </div>
              <div>
                <p className={mutedText}>Engagement</p>
                <p className="font-heading text-xl">
                  {campaign.totalEngagement.toLocaleString()}
                </p>
              </div>
              <div>
                <p className={mutedText}>Clicks</p>
                <p className="font-heading text-xl">{campaign.totalClicks.toLocaleString()}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
