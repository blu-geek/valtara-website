export type TimeRange = '7d' | '30d' | '90d'
export type Platform =
  | 'all'
  | 'linkedin'
  | 'instagram'
  | 'x'
  | 'facebook'
  | 'youtube'

export interface Post {
  id: string
  platform: Exclude<Platform, 'all'>
  title: string
  date: string
  likes: number
  reposts: number
  comments: number
  clicks: number
}

export interface KpiSnapshot {
  postsPublished: number
  totalEngagement: number
  totalClicks: number
  engagementRatePct: number
}

export interface ChartPoint {
  label: string
  value: number
}

export interface PlatformShare {
  platform: Exclude<Platform, 'all'>
  label: string
  value: number
}

export interface HeatmapCell {
  day: string
  hour: number
  intensity: number // 0-1
}

export interface Breakdown {
  label: string
  value: number // percentage, sums to ~100 within a set
}

export interface InsightsSnapshot {
  kpis: KpiSnapshot
  trend: ChartPoint[]
  platformShare: PlatformShare[]
  heatmap: HeatmapCell[]
  forecastValue: number
  forecastDeltaPct: number
}

export const platforms: { id: Exclude<Platform, 'all'>; label: string }[] = [
  { id: 'linkedin', label: 'LinkedIn' },
  { id: 'instagram', label: 'Instagram' },
  { id: 'x', label: 'X' },
  { id: 'facebook', label: 'Facebook' },
  { id: 'youtube', label: 'YouTube' },
]

export const timeRanges: { id: TimeRange; label: string }[] = [
  { id: '7d', label: '7D' },
  { id: '30d', label: '30D' },
  { id: '90d', label: '90D' },
]

const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

// Deterministic PRNG (mulberry32) — same (timeRange, platform) always
// produces the same mock numbers, so the UI doesn't jitter on re-render,
// without needing to hand-write thousands of literal data points.
function mulberry32(seed: number) {
  let a = seed
  return function () {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function seedFrom(...parts: string[]): number {
  const str = parts.join('|')
  let hash = 0
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i)
    hash |= 0
  }
  return hash
}

const trendPoints: Record<TimeRange, string[]> = {
  '7d': ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  '30d': ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
  '90d': ['Month 1', 'Month 2', 'Month 3'],
}

const scaleByRange: Record<TimeRange, number> = { '7d': 1, '30d': 3.8, '90d': 9.5 }

export function getInsightsSnapshot(
  timeRange: TimeRange,
  platform: Platform,
): InsightsSnapshot {
  const rand = mulberry32(seedFrom(timeRange, platform))
  const scale = scaleByRange[timeRange]
  const platformMultiplier = platform === 'all' ? 2.6 : 1

  const trend = trendPoints[timeRange].map((label) => ({
    label,
    value: Math.round((400 + rand() * 900) * scale * platformMultiplier),
  }))

  const totalEngagement = trend.reduce((sum, p) => sum + p.value, 0)
  const postsPublished = Math.round((6 + rand() * 10) * scale * platformMultiplier)
  const totalClicks = Math.round(totalEngagement * (0.18 + rand() * 0.1))
  const engagementRatePct = Number((3 + rand() * 5).toFixed(1))

  const platformShare: PlatformShare[] = platforms.map((p) => ({
    platform: p.id,
    label: p.label,
    value: Math.round(10 + mulberry32(seedFrom(timeRange, p.id))() * 30),
  }))
  const shareTotal = platformShare.reduce((sum, p) => sum + p.value, 0)
  platformShare.forEach((p) => {
    p.value = Math.round((p.value / shareTotal) * 100)
  })

  const heatmap: HeatmapCell[] = []
  for (const day of days) {
    for (let hour = 0; hour < 24; hour += 2) {
      const hRand = mulberry32(seedFrom(timeRange, platform, day, String(hour)))
      // Business-hours + evening bias so the heatmap reads like real
      // engagement data rather than pure noise.
      const bizHoursBoost = hour >= 8 && hour <= 20 ? 0.35 : 0
      heatmap.push({
        day,
        hour,
        intensity: Math.min(1, hRand() * 0.6 + bizHoursBoost),
      })
    }
  }

  const forecastDeltaPct = Number((4 + rand() * 8).toFixed(1))
  const lastTrend = trend[trend.length - 1]?.value ?? 0
  const forecastValue = Math.round(lastTrend * (1 + forecastDeltaPct / 100))

  return {
    kpis: { postsPublished, totalEngagement, totalClicks, engagementRatePct },
    trend,
    platformShare,
    heatmap,
    forecastValue,
    forecastDeltaPct,
  }
}

export function getRegionBreakdown(platform: Platform): Breakdown[] {
  const rand = mulberry32(seedFrom('region', platform))
  const raw = [
    { label: 'United States', value: 20 + rand() * 20 },
    { label: 'United Kingdom', value: 10 + rand() * 15 },
    { label: 'Canada', value: 8 + rand() * 12 },
    { label: 'Australia', value: 5 + rand() * 10 },
    { label: 'Other', value: 5 + rand() * 10 },
  ]
  const total = raw.reduce((sum, r) => sum + r.value, 0)
  return raw.map((r) => ({ label: r.label, value: Math.round((r.value / total) * 100) }))
}

export function getDemographicBreakdown(platform: Platform): Breakdown[] {
  const rand = mulberry32(seedFrom('demo', platform))
  const raw = [
    { label: '18–24', value: 8 + rand() * 12 },
    { label: '25–34', value: 20 + rand() * 15 },
    { label: '35–44', value: 15 + rand() * 15 },
    { label: '45–54', value: 8 + rand() * 10 },
    { label: '55+', value: 5 + rand() * 8 },
  ]
  const total = raw.reduce((sum, r) => sum + r.value, 0)
  return raw.map((r) => ({ label: r.label, value: Math.round((r.value / total) * 100) }))
}

export interface ScheduledPost {
  id: string
  platform: Exclude<Platform, 'all'>
  title: string
  date: string
  time: string
  status: 'scheduled' | 'draft' | 'needs-approval'
}

export const seedScheduledPosts: ScheduledPost[] = [
  { id: 's1', platform: 'linkedin', title: 'Announcing the Bequesta GTM launch', date: 'Jul 22, 2026', time: '9:00 AM', status: 'scheduled' },
  { id: 's2', platform: 'instagram', title: 'Behind the scenes: Chessmass grant reapplication', date: 'Jul 23, 2026', time: '12:30 PM', status: 'draft' },
  { id: 's3', platform: 'x', title: 'Thread: what a 30-day AI build sprint actually looks like', date: 'Jul 24, 2026', time: '10:00 AM', status: 'needs-approval' },
  { id: 's4', platform: 'youtube', title: 'Cognitive Code Ep. 15 — Grant writing with AI', date: 'Jul 25, 2026', time: '2:00 PM', status: 'scheduled' },
  { id: 's5', platform: 'facebook', title: 'Free-Build Campaign: week 3 recap', date: 'Jul 27, 2026', time: '11:00 AM', status: 'scheduled' },
]

export interface Campaign {
  id: string
  name: string
  status: 'active' | 'scheduled' | 'completed'
  posts: number
  totalEngagement: number
  totalClicks: number
  startDate: string
}

export const seedCampaigns: Campaign[] = [
  { id: 'c1', name: 'Free-Build Campaign Launch', status: 'active', posts: 6, totalEngagement: 4820, totalClicks: 1240, startDate: 'Jun 20, 2026' },
  { id: 'c2', name: 'Cognitive Code Podcast Push', status: 'active', posts: 4, totalEngagement: 2110, totalClicks: 780, startDate: 'Jul 1, 2026' },
  { id: 'c3', name: 'Bequesta GTM Teaser', status: 'scheduled', posts: 3, totalEngagement: 0, totalClicks: 0, startDate: 'Jul 22, 2026' },
  { id: 'c4', name: 'Q2 Recap', status: 'completed', posts: 5, totalEngagement: 3660, totalClicks: 990, startDate: 'Jun 1, 2026' },
]

export interface AutomationRule {
  id: string
  name: string
  description: string
  enabled: boolean
}

export const seedAutomations: AutomationRule[] = [
  { id: 'a1', name: 'Auto-share new blog posts', description: 'Automatically post to LinkedIn and X when a new article publishes on the blog.', enabled: true },
  { id: 'a2', name: 'Boost high performers', description: 'Flag any post exceeding a 5% engagement rate for a paid boost review.', enabled: true },
  { id: 'a3', name: 'Cross-post YouTube uploads', description: 'Share a teaser clip to Instagram and X within an hour of a new YouTube upload.', enabled: false },
  { id: 'a4', name: 'Weekly performance digest', description: 'Send a summary of top posts and KPIs to the team every Monday at 9am.', enabled: true },
]

export const seedPosts: Post[] = [
  { id: 'p1', platform: 'linkedin', title: 'How AI is reshaping estate planning workflows', date: 'Jul 8, 2026', likes: 342, reposts: 58, comments: 41, clicks: 890 },
  { id: 'p2', platform: 'instagram', title: 'Behind the build: shipping Valt Omni Agent', date: 'Jul 7, 2026', likes: 1204, reposts: 96, comments: 87, clicks: 410 },
  { id: 'p3', platform: 'x', title: 'Thread: 5 signs your ops team needs workflow automation', date: 'Jul 6, 2026', likes: 621, reposts: 214, comments: 63, clicks: 1320 },
  { id: 'p4', platform: 'linkedin', title: 'Cognitive Code Ep. 14 — AI compliance in regulated industries', date: 'Jul 4, 2026', likes: 289, reposts: 34, comments: 22, clicks: 560 },
  { id: 'p5', platform: 'facebook', title: 'Case study: 40% faster onboarding with Valt HR Suite', date: 'Jul 3, 2026', likes: 178, reposts: 22, comments: 19, clicks: 305 },
  { id: 'p6', platform: 'youtube', title: 'Product walkthrough: Valtara Insights dashboard', date: 'Jul 2, 2026', likes: 892, reposts: 41, comments: 103, clicks: 2140 },
  { id: 'p7', platform: 'instagram', title: 'Team spotlight: building Think | Build | Ship', date: 'Jun 30, 2026', likes: 754, reposts: 62, comments: 55, clicks: 210 },
  { id: 'p8', platform: 'x', title: 'Hot take: most "AI-powered" tools are just AI-labeled', date: 'Jun 28, 2026', likes: 1830, reposts: 512, comments: 240, clicks: 980 },
  { id: 'p9', platform: 'linkedin', title: 'Why human-in-the-loop AI beats full automation', date: 'Jun 26, 2026', likes: 445, reposts: 71, comments: 38, clicks: 720 },
  { id: 'p10', platform: 'youtube', title: 'Live demo: Valt PM Suite bottleneck detection', date: 'Jun 24, 2026', likes: 612, reposts: 29, comments: 74, clicks: 1450 },
  { id: 'p11', platform: 'facebook', title: 'Announcing the Free-Build Campaign', date: 'Jun 22, 2026', likes: 96, reposts: 14, comments: 11, clicks: 188 },
  { id: 'p12', platform: 'instagram', title: 'A day in the life: shipping enterprise AI', date: 'Jun 20, 2026', likes: 980, reposts: 88, comments: 91, clicks: 340 },
]
