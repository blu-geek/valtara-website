import { platforms } from '../data'
import type { Post } from '../data'

interface PostsTableProps {
  posts: Post[]
  theme: 'light' | 'dark'
}

const platformLabel = Object.fromEntries(platforms.map((p) => [p.id, p.label]))

export function PostsTable({ posts, theme }: PostsTableProps) {
  const isDark = theme === 'dark'
  const borderClass = isDark ? 'border-white/10' : 'border-border'

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[640px] border-collapse text-sm">
        <thead>
          <tr className={`border-b ${borderClass} text-left`}>
            <th className={`py-2 pr-4 font-normal ${isDark ? 'text-white/50' : 'text-black/50'}`}>
              Platform
            </th>
            <th className={`py-2 pr-4 font-normal ${isDark ? 'text-white/50' : 'text-black/50'}`}>
              Post
            </th>
            <th className={`py-2 pr-4 text-right font-normal ${isDark ? 'text-white/50' : 'text-black/50'}`}>
              Likes
            </th>
            <th className={`py-2 pr-4 text-right font-normal ${isDark ? 'text-white/50' : 'text-black/50'}`}>
              Reposts
            </th>
            <th className={`py-2 pr-4 text-right font-normal ${isDark ? 'text-white/50' : 'text-black/50'}`}>
              Comments
            </th>
            <th className={`py-2 pr-4 text-right font-normal ${isDark ? 'text-white/50' : 'text-black/50'}`}>
              Clicks
            </th>
            <th className={`py-2 text-right font-normal ${isDark ? 'text-white/50' : 'text-black/50'}`}>
              Date
            </th>
          </tr>
        </thead>
        <tbody>
          {posts.map((post) => (
            <tr key={post.id} className={`border-b ${borderClass}`}>
              <td className="py-3 pr-4">
                <span className="rounded-full bg-brand-blue/10 px-2.5 py-1 text-xs text-brand-blue">
                  {platformLabel[post.platform]}
                </span>
              </td>
              <td className={`py-3 pr-4 ${isDark ? 'text-white/90' : 'text-black/90'}`}>
                {post.title}
              </td>
              <td className="py-3 pr-4 text-right">{post.likes.toLocaleString()}</td>
              <td className="py-3 pr-4 text-right">{post.reposts.toLocaleString()}</td>
              <td className="py-3 pr-4 text-right">{post.comments.toLocaleString()}</td>
              <td className="py-3 pr-4 text-right">{post.clicks.toLocaleString()}</td>
              <td className={`py-3 text-right ${isDark ? 'text-white/50' : 'text-black/50'}`}>
                {post.date}
              </td>
            </tr>
          ))}
          {posts.length === 0 && (
            <tr>
              <td
                colSpan={7}
                className={`py-6 text-center ${isDark ? 'text-white/50' : 'text-black/50'}`}
              >
                No posts for this platform yet.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}
