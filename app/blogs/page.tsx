import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight, PenLine } from 'lucide-react'
import { getAllBlogs } from '@/lib/markdown'

export const metadata: Metadata = {
  title: 'Blog',
  description:
    'Thoughts, tutorials, and insights about web development, products, and technology from Akhil BG.',
}

function Tags({ tags }: { tags?: string[] }) {
  if (!tags?.length) return null
  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <span key={tag} className="rounded-full bg-line px-3 py-1 text-xs font-medium text-ink-72">
          {tag}
        </span>
      ))}
    </div>
  )
}

export default function BlogsPage() {
  const blogs = getAllBlogs()
  const [latest, ...rest] = blogs

  return (
    <div className="pb-8 pt-16 lg:pt-24">
      <header className="grid gap-8 border-b border-line pb-12 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <div>
          <span className="glass inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium uppercase tracking-[0.12em] text-ink-72">
            <PenLine size={13} className="text-accent-text" aria-hidden="true" />
            Writing
          </span>
          <h1 className="mt-6 text-balance font-display text-[3rem] font-normal leading-[1.02] tracking-[-0.04em] text-ink sm:text-[4.5rem]">
            Notes on what I build
          </h1>
        </div>
        <div className="lg:pb-3">
          <p className="text-lg leading-relaxed text-ink-56">
            Thoughts, tutorials and lessons from shipping web products: frontend, AI and the startups behind them.
          </p>
          <p className="mt-4 font-mono text-sm text-ink-40">
            {blogs.length} {blogs.length === 1 ? 'post' : 'posts'}
          </p>
        </div>
      </header>

      {blogs.length === 0 ? (
        <p className="glass mt-12 rounded-3xl p-10 text-center text-ink-56">
          No blog posts yet. Check back soon for new content.
        </p>
      ) : (
        <>
          <Link
            href={`/blogs/${latest.id}`}
            className="glass group mt-12 grid gap-8 rounded-[28px] p-8 transition-transform duration-500 hover:-translate-y-1 sm:p-10 lg:grid-cols-[1fr_1.3fr]"
          >
            <div className="flex flex-col justify-between gap-6">
              <span className="accent-pill w-fit rounded-full px-3 py-1 text-xs font-medium">Latest</span>
              <p className="font-mono text-sm text-ink-40">
                {latest.date} · {latest.author}
              </p>
            </div>
            <div>
              <h2 className="flex items-start justify-between gap-4 font-display text-[1.9rem] font-normal leading-tight tracking-[-0.03em] text-ink transition-colors group-hover:text-accent-text sm:text-[2.3rem]">
                {latest.title}
                <ArrowUpRight
                  size={22}
                  className="mt-2 shrink-0 text-ink-40 transition-transform duration-500 group-hover:rotate-45 group-hover:text-accent-text"
                  aria-hidden="true"
                />
              </h2>
              <p className="mt-4 leading-relaxed text-ink-56">{latest.excerpt}</p>
              <div className="mt-6">
                <Tags tags={latest.tags} />
              </div>
            </div>
          </Link>

          {rest.length > 0 && (
            <div className="mt-5 grid gap-5 md:grid-cols-2">
              {rest.map((blog) => (
                <Link
                  key={blog.id}
                  href={`/blogs/${blog.id}`}
                  className="glass group flex flex-col rounded-[28px] p-7 transition-transform duration-500 hover:-translate-y-1"
                >
                  <p className="font-mono text-sm text-ink-40">
                    {blog.date} · {blog.author}
                  </p>
                  <h2 className="mt-4 flex items-start justify-between gap-4 font-display text-[1.45rem] font-normal leading-snug tracking-[-0.02em] text-ink transition-colors group-hover:text-accent-text">
                    {blog.title}
                    <ArrowUpRight
                      size={18}
                      className="mt-1 shrink-0 text-ink-40 transition-transform duration-500 group-hover:rotate-45 group-hover:text-accent-text"
                      aria-hidden="true"
                    />
                  </h2>
                  <p className="mt-3 flex-1 leading-relaxed text-ink-56">{blog.excerpt}</p>
                  <div className="mt-5">
                    <Tags tags={blog.tags} />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  )
}
