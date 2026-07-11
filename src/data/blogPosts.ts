export interface BlogPost {
  category: string
  title: string
  dek: string
  author: string
  date: string
}

export const blogTabs = [
  'Snapshot',
  'Business AI',
  'Automate Tasks',
  'Data Insights',
] as const

export type BlogTab = (typeof blogTabs)[number]

// Copy per audit/site-audit.md — "Blog teaser" section, all 16 cards verbatim
// (author names are the live site's placeholder names, ported as-is per
// Francis's decision).
export const blogPosts: BlogPost[] = [
  {
    category: 'AI Breakthroughs',
    title: 'Transforming Industries',
    dek: 'Boost efficiency and streamline your operations with AI.',
    author: 'Jordan Taylor',
    date: 'Apr 10, 2025',
  },
  {
    category: 'Automation',
    title: 'Simplify Your Processes',
    dek: 'Experience the ease of automation with our AI tools.',
    author: 'Taylor Morgan',
    date: 'Aug 17, 2024',
  },
  {
    category: 'Predictive',
    title: 'Anticipate the Future',
    dek: 'Use AI to forecast trends and make strategic decisions.',
    author: 'Alex Jordan',
    date: 'Feb 14, 2025',
  },
  {
    category: 'Innovation',
    title: 'Leading the Change',
    dek: 'Stay ahead with our innovative AI solutions.',
    author: 'Casey Lee',
    date: 'Mar 16, 2024',
  },
  {
    category: 'AI Trends',
    title: 'Stay on the Cutting Edge',
    dek: 'Keep up with the latest in AI advancements.',
    author: 'Morgan Riley',
    date: 'Oct 18, 2023',
  },
  {
    category: 'Efficiency',
    title: 'Enhance Your Business',
    dek: 'Maximize output with our efficient AI tools.',
    author: 'Jamie Alex',
    date: 'Oct 20, 2023',
  },
  {
    category: 'Data-Driven',
    title: 'Empower Your Strategy',
    dek: 'Leverage data insights for strategic decisions.',
    author: 'Riley Taylor',
    date: 'Oct 22, 2023',
  },
  {
    category: 'AI Solutions',
    title: 'Revolutionize Operations',
    dek: 'Transform your business with our AI solutions.',
    author: 'Jordan Casey',
    date: 'Oct 24, 2023',
  },
  {
    category: 'Innovation',
    title: 'Leading the AI Charge',
    dek: 'Join us in shaping the future of AI.',
    author: 'Taylor Alex',
    date: 'Oct 26, 2023',
  },
  {
    category: 'Automation',
    title: 'Seamless Integration',
    dek: 'Integrate AI effortlessly into your systems.',
    author: 'Alex Jamie',
    date: 'Oct 28, 2023',
  },
  {
    category: 'Predictive',
    title: 'Stay Ahead of Trends',
    dek: 'Adapt quickly with AI-driven insights.',
    author: 'Casey Morgan',
    date: 'Oct 30, 2023',
  },
  {
    category: 'Efficiency',
    title: 'Streamline Your Operations',
    dek: 'Enhance efficiency with our AI tools.',
    author: 'Morgan Jamie',
    date: 'Nov 1, 2023',
  },
  {
    category: 'AI Insights',
    title: 'Explore New Horizons',
    dek: 'Unlock business potential with AI.',
    author: 'Riley Alex',
    date: 'Nov 3, 2023',
  },
  {
    category: 'Data-Driven',
    title: 'Harness Data Power',
    dek: 'Drive growth with data insights.',
    author: 'Jamie Taylor',
    date: 'Nov 5, 2023',
  },
  {
    category: 'AI Solutions',
    title: 'Innovate with Intelligence',
    dek: 'Revolutionize strategies with AI.',
    author: 'Jordan Riley',
    date: 'Nov 7, 2023',
  },
  {
    category: 'Innovation',
    title: 'AI for Tomorrow',
    dek: 'Future-proof your business with AI.',
    author: 'Taylor Casey',
    date: 'Nov 9, 2023',
  },
]

// ASSUMPTION: the audit captured the 4 tab labels but not which posts belong
// to which tab. Heuristic grouping by category — Snapshot shows everything.
export function postsForTab(tab: BlogTab): BlogPost[] {
  const tabCategories: Record<Exclude<BlogTab, 'Snapshot'>, string[]> = {
    'Business AI': [
      'Innovation',
      'Efficiency',
      'AI Solutions',
      'AI Breakthroughs',
      'AI Trends',
    ],
    'Automate Tasks': ['Automation'],
    'Data Insights': ['Predictive', 'Data-Driven', 'AI Insights'],
  }

  if (tab === 'Snapshot') return blogPosts
  return blogPosts.filter((p) => tabCategories[tab].includes(p.category))
}