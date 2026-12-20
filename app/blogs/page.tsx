import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { getAllBlogs } from '@/lib/markdown'

export const metadata: Metadata = {
  title: 'Blog',
  description:
    'Thoughts, tutorials, and insights about web development, products, and technology from Akhil BG.',
}

export default function BlogsPage() {
  const blogs = getAllBlogs()

  return (
    <div className="pb-12 pt-14 lg:pt-20">
      <div>
        <h1 className="text-balance font-display text-[2.8rem] font-normal tracking-[-0.03em] text-ink">
          Blog Posts
        </h1>
        <p className="mt-4 text-lg text-ink-56">
          Thoughts, tutorials, and insights about web development and technology.
        </p>
      </div>

      <div className="mt-12">
        {blogs.length === 0 ? (
          <p className="glass rounded-3xl p-10 text-center text-ink-56">
            No blog posts yet. Check back soon for new content.
          </p>
        ) : (
          <div className="space-y-5">
            {blogs.map((blog) => (
              <Link
                key={blog.id}
                href={`/blogs/${blog.id}`}
                className="glass group block rounded-3xl p-7 transition-transform duration-500 hover:-translate-y-1"
              >
                <div className="flex items-center gap-2 font-mono text-sm text-ink-40">
                  <span>{blog.date}</span>
                  <span aria-hidden="true">•</span>
                  <span>{blog.author}</span>
                </div>
                <h2 className="mt-3 flex items-start justify-between gap-4 font-display text-[1.45rem] font-normal tracking-[-0.02em] text-ink transition-colors group-hover:text-accent-text">
                  {blog.title}
                  <ArrowUpRight
                    size={18}
                    className="mt-1 shrink-0 text-ink-40 transition-transform duration-500 group-hover:rotate-45 group-hover:text-accent-text"
                    aria-hidden="true"
                  />
                </h2>
                <p className="mt-3 leading-relaxed text-ink-56">{blog.excerpt}</p>
                {blog.tags && blog.tags.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {blog.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-line px-3 py-1 text-xs font-medium text-ink-72"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
