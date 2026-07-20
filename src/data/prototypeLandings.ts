export interface LandingFeature {
  title: string
  description: string
}

export interface PrototypeLanding {
  slug: string
  name: string
  eyebrow: string
  tagline: string
  description: string
  /** The live interactive prototype this landing page leads to. */
  demoHref: string
  features: LandingFeature[]
  industries: string[]
}

// Copy grounded in what each prototype actually does — pulled from its own
// component/data files (src/prototypes/<slug>/), not invented capability.
// These are demo-data prototypes, not live products — language stays
// consistent with that (see each prototype's own useMeta description).
export const prototypeLandings: PrototypeLanding[] = [
  {
    slug: 'insights',
    name: 'Valtara Insights',
    eyebrow: 'Content & Social Analytics',
    tagline: 'See exactly what your content is doing — across every channel.',
    description:
      'Valtara Insights pulls posts, engagement, and audience data from every channel into one dashboard, so you stop guessing what worked and start acting on what the numbers actually show.',
    demoHref: '/suites/insights',
    features: [
      {
        title: 'Cross-Channel KPI Tiles',
        description:
          'Posts published, total engagement, total clicks, and engagement rate — filterable by time range and platform.',
      },
      {
        title: 'Engagement Forecasting',
        description:
          'A trend chart projects where engagement is headed next, not just where it has been.',
      },
      {
        title: 'Platform Share Breakdown',
        description:
          'A live donut chart shows which channel is actually carrying your engagement this period.',
      },
      {
        title: 'Best-Time-to-Post Heatmap',
        description:
          'A day-by-hour heatmap surfaces exactly when your audience is most active.',
      },
      {
        title: 'Audience Breakdown',
        description:
          'Region and age-group composition, so content decisions are backed by who is actually watching.',
      },
      {
        title: 'Recent Posts Table',
        description:
          'Every post with its likes, reposts, comments, and clicks — sortable, filterable, in one place.',
      },
    ],
    industries: ['Marketing Teams', 'Social Media Management', 'Agencies'],
  },
  {
    slug: 'pm',
    name: 'Valt PM Suite',
    eyebrow: 'Project Management',
    tagline: 'A board that tells you where the bottleneck is before you ask.',
    description:
      'Valt PM Suite is a drag-and-drop project board that watches your work-in-progress column and flags when it is overloaded, alongside the workload and completion analytics that explain why.',
    demoHref: '/suites/pm',
    features: [
      {
        title: 'Drag-and-Drop Kanban Board',
        description:
          'To Do, In Progress, Done — move tasks across columns with full keyboard support, not just mouse drag.',
      },
      {
        title: 'Automatic Bottleneck Detection',
        description:
          'A recommendation banner flags the board the moment In Progress work exceeds a healthy threshold.',
      },
      {
        title: 'Workload by Assignee',
        description:
          'A resource-allocation chart shows exactly who is carrying how much, at a glance.',
      },
      {
        title: 'Completion Trend',
        description:
          'Tasks completed per day, tracked over time — the pace of the team, not just its backlog.',
      },
      {
        title: 'Priority Breakdown',
        description:
          'High, medium, and low-priority task counts, so nothing urgent gets buried in the board.',
      },
      {
        title: 'Live Overview Metrics',
        description:
          'Total tasks, completion rate, overdue count, and average cycle time in one summary tab.',
      },
    ],
    industries: ['Agencies & Consultancies', 'Construction', 'Product Teams'],
  },
  {
    slug: 'hospitality',
    name: 'Valt Hospitality Suite',
    eyebrow: 'Hospitality Management',
    tagline: 'Pricing that moves with demand — and rooms you can manage in one tap.',
    description:
      'Valt Hospitality Suite runs a live room grid where a single click cycles a room through its status, while a demand dial repricing every room in real time and analytics show exactly where the revenue is coming from.',
    demoHref: '/suites/hospitality',
    features: [
      {
        title: 'Live Room Grid',
        description:
          'Every room at a glance — click a room to cycle it through available, occupied, and cleaning status.',
      },
      {
        title: 'Dynamic Demand Pricing',
        description:
          'A low/medium/high demand dial reprices every room in real time across the whole property.',
      },
      {
        title: 'Occupancy Trend',
        description:
          'A 7-day occupancy chart shows the pattern behind the numbers, not just a single snapshot.',
      },
      {
        title: 'Revenue by Room Type',
        description:
          'See which room category is actually driving revenue right now, broken down by type.',
      },
      {
        title: 'Upcoming Check-Ins',
        description:
          'A dedicated panel keeps the next arrivals visible without digging through a booking calendar.',
      },
      {
        title: 'Live Revenue & Rate Stats',
        description:
          'Occupancy percentage, occupied-room count, estimated revenue today, and average daily rate — always current.',
      },
    ],
    industries: ['Hotels & Resorts', 'Vacation Rentals', 'Property Management'],
  },
]
