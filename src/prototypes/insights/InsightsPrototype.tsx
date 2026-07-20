import { useMemo, useState } from 'react'
import { Container } from '../../components/Container'
import { useMeta } from '../../hooks/useMeta'
import {
  getDemographicBreakdown,
  getInsightsSnapshot,
  getRegionBreakdown,
  seedAutomations,
  seedCampaigns,
  seedPosts,
  seedScheduledPosts,
} from './data'
import type { Platform, TimeRange } from './data'
import { ThemeToggle } from './components/ThemeToggle'
import { Sidebar } from './components/Sidebar'
import { TimeRangeFilter } from './components/TimeRangeFilter'
import { PlatformFilter } from './components/PlatformFilter'
import { KpiTile } from './components/KpiTile'
import { BarChart } from './components/BarChart'
import { DonutChart } from './components/DonutChart'
import { EngagementHeatmap } from './components/EngagementHeatmap'
import { AudiencePanel } from './components/AudiencePanel'
import { PostsTable } from './components/PostsTable'
import { ForecastCallout } from './components/ForecastCallout'
import { ContentCalendar } from './components/ContentCalendar'
import { CampaignsPanel } from './components/CampaignsPanel'
import { AutomationsPanel } from './components/AutomationsPanel'

const sidebarItems = [
  { id: 'overview', label: 'Overview', icon: '📊' },
  { id: 'calendar', label: 'Content Calendar', icon: '🗓️' },
  { id: 'campaigns', label: 'Campaigns', icon: '📣' },
  { id: 'automations', label: 'Automations', icon: '⚙️' },
]

export function InsightsPrototype() {
  useMeta({
    title: 'Valtara Insights — Live Prototype | Valtara AI',
    description:
      'Interactive prototype of Valtara Insights, a content creation and social analytics dashboard. Demo data — not a live product.',
    robots: 'noindex, follow',
    canonicalPath: '/suites/insights',
  })

  const [activeTab, setActiveTab] = useState('overview')
  const [timeRange, setTimeRange] = useState<TimeRange>('30d')
  const [platform, setPlatform] = useState<Platform>('all')
  const [theme, setTheme] = useState<'light' | 'dark'>('light')
  const isDark = theme === 'dark'
  const borderClass = isDark ? 'border-white/10' : 'border-border'

  const snapshot = useMemo(
    () => getInsightsSnapshot(timeRange, platform),
    [timeRange, platform],
  )
  const region = useMemo(() => getRegionBreakdown(platform), [platform])
  const demographics = useMemo(
    () => getDemographicBreakdown(platform),
    [platform],
  )
  const posts = useMemo(
    () =>
      platform === 'all'
        ? seedPosts
        : seedPosts.filter((p) => p.platform === platform),
    [platform],
  )

  return (
    <div className={isDark ? 'bg-black text-white' : 'bg-white text-black'}>
      <div className="mx-auto flex max-w-[1440px] flex-col sm:flex-row">
        <Sidebar items={sidebarItems} active={activeTab} onChange={setActiveTab} theme={theme} />

        <div className="min-w-0 flex-1">
          <Container className="py-10 sm:py-16">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-brand-blue text-sm tracking-wide uppercase">
                  Content Creation Dashboard
                </p>
                <h1 className="mt-2 font-heading text-4xl">Valtara Insights</h1>
                <p className={`mt-2 max-w-xl text-sm ${isDark ? 'text-white/60' : 'text-black/60'}`}>
                  Automate posts across every channel and see exactly what's
                  working — engagement, reach, clicks, and audience, in one view.
                </p>
              </div>
              <ThemeToggle theme={theme} onToggle={() => setTheme(isDark ? 'light' : 'dark')} />
            </div>

            {activeTab === 'overview' && (
              <>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <TimeRangeFilter value={timeRange} onChange={setTimeRange} theme={theme} />
                  <PlatformFilter value={platform} onChange={setPlatform} theme={theme} />
                </div>

                <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  <KpiTile
                    label="Posts Published"
                    value={snapshot.kpis.postsPublished.toLocaleString()}
                    theme={theme}
                  />
                  <KpiTile
                    label="Total Engagement"
                    value={snapshot.kpis.totalEngagement.toLocaleString()}
                    theme={theme}
                  />
                  <KpiTile
                    label="Total Clicks"
                    value={snapshot.kpis.totalClicks.toLocaleString()}
                    theme={theme}
                  />
                  <KpiTile
                    label="Avg. Engagement Rate"
                    value={`${snapshot.kpis.engagementRatePct}%`}
                    theme={theme}
                  />
                </div>

                <div className="mt-6">
                  <ForecastCallout
                    value={snapshot.forecastValue}
                    deltaPct={snapshot.forecastDeltaPct}
                    theme={theme}
                  />
                </div>

                <div className="mt-10 grid gap-8 lg:grid-cols-2">
                  <div className={`rounded-2xl border p-6 ${borderClass}`}>
                    <p className="mb-4 text-sm font-normal">Engagement over time</p>
                    <BarChart
                      data={snapshot.trend}
                      forecastValue={snapshot.forecastValue}
                      forecastLabel="Forecast"
                      theme={theme}
                    />
                  </div>
                  <div className={`rounded-2xl border p-6 ${borderClass}`}>
                    <p className="mb-4 text-sm font-normal">
                      Engagement share by platform
                    </p>
                    {platform === 'all' ? (
                      <DonutChart data={snapshot.platformShare} theme={theme} />
                    ) : (
                      <p className={isDark ? 'text-white/50' : 'text-black/50'}>
                        Select "All Platforms" to see the composition breakdown.
                      </p>
                    )}
                  </div>
                </div>

                <div className={`mt-8 rounded-2xl border p-6 ${borderClass}`}>
                  <p className="mb-4 text-sm font-normal">
                    Best time to post — engagement heatmap
                  </p>
                  <EngagementHeatmap data={snapshot.heatmap} theme={theme} />
                </div>

                <div className={`mt-8 grid gap-8 rounded-2xl border p-6 sm:grid-cols-2 ${borderClass}`}>
                  <AudiencePanel title="Audience by Region" data={region} theme={theme} />
                  <AudiencePanel title="Audience by Age" data={demographics} theme={theme} />
                </div>

                <div className="mt-8">
                  <p className="mb-4 text-sm font-normal">Recent Posts</p>
                  <PostsTable posts={posts} theme={theme} />
                </div>
              </>
            )}

            {activeTab === 'calendar' && (
              <div className="mt-8">
                <p className={`mb-4 text-sm ${isDark ? 'text-white/60' : 'text-black/60'}`}>
                  Upcoming posts scheduled across every channel.
                </p>
                <ContentCalendar posts={seedScheduledPosts} theme={theme} />
              </div>
            )}

            {activeTab === 'campaigns' && (
              <div className="mt-8">
                <p className={`mb-4 text-sm ${isDark ? 'text-white/60' : 'text-black/60'}`}>
                  Grouped performance across every active, scheduled, and completed campaign.
                </p>
                <CampaignsPanel campaigns={seedCampaigns} theme={theme} />
              </div>
            )}

            {activeTab === 'automations' && (
              <div className="mt-8">
                <p className={`mb-4 text-sm ${isDark ? 'text-white/60' : 'text-black/60'}`}>
                  Rules that run automatically — toggle any of them on or off.
                </p>
                <AutomationsPanel rules={seedAutomations} theme={theme} />
              </div>
            )}
          </Container>
        </div>
      </div>
    </div>
  )
}
