import { useState } from 'react'
import { Container } from '../components/Container'
import { SectionHeading } from '../components/SectionHeading'
import { blogTabs, postsForTab } from '../data/blogPosts'
import type { BlogTab } from '../data/blogPosts'

export function BlogTeaser() {
  const [activeTab, setActiveTab] = useState<BlogTab>('Snapshot')
  const posts = postsForTab(activeTab)

  return (
    <section className="bg-white py-32">
      <Container>
        <SectionHeading
          eyebrow="Discover Tomorrow"
          title="Cutting-Edge AI Innovations"
          description="Unleash the power of AI to revolutionize your industry."
        />

        <div className="mt-12 flex flex-wrap justify-center gap-2">
          {blogTabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`rounded-full px-5 py-2 text-sm transition-colors ${
                activeTab === tab
                  ? 'bg-accent-lime text-black'
                  : 'bg-surface text-black/70 hover:bg-border'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {posts.map((post) => (
            <a
              key={post.title}
              href="https://blog.valtara.ai"
              target="_blank"
              rel="noreferrer"
              className="flex flex-col rounded-2xl border border-border p-6 transition-shadow hover:shadow-lg"
            >
              <span className="text-xs uppercase tracking-wide text-brand-blue">
                {post.category}
              </span>
              <h3 className="mt-2 text-lg leading-snug">{post.title}</h3>
              <p className="mt-2 flex-1 text-sm text-black/70">{post.dek}</p>
              <div className="mt-4 flex items-center justify-between text-xs text-black/50">
                <span>{post.author}</span>
                <span>{post.date}</span>
              </div>
            </a>
          ))}
        </div>
      </Container>
    </section>
  )
}