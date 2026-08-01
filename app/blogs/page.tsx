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
    <div className="pt-28 pb-24">
      <div className="container-narrow">
        <h1 className="text-balance text-4xl font-semibold tracking-[-0.03em] text-ink">
          Blog Posts
        </h1>
        <p className="mt-4 text-lg text-ink-soft">
          Thoughts, tutorials, and insights about web development and technology.
        </p>
      </div>

      <div className="container-page mt-12 max-w-3xl">
        {blogs.length === 0 ? (
          <p className="rounded-2xl border border-line bg-surface-soft p-10 text-center text-ink-soft">
            No blog posts yet. Check back soon for new content.
          </p>
        ) : (
          <div className="space-y-5">
            {blogs.map((blog) => (
              <Link
                key={blog.id}
                href={`/blogs/${blog.id}`}
                className="group block rounded-2xl border border-line bg-surface p-7 shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-lift"
              >
                <div className="flex items-center gap-2 text-sm text-ink-soft">
                  <span>{blog.date}</span>
                  <span aria-hidden="true">•</span>
                  <span>{blog.author}</span>
                </div>
                <h2 className="mt-3 flex items-start justify-between gap-4 text-xl font-semibold tracking-tight text-ink group-hover:text-accent-ink">
                  {blog.title}
                  <ArrowUpRight
                    size={18}
                    className="mt-1 shrink-0 text-ink-soft transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
                    aria-hidden="true"
                  />
                </h2>
                <p className="mt-3 leading-relaxed text-ink-soft">{blog.excerpt}</p>
                {blog.tags && blog.tags.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {blog.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-surface-soft px-3 py-1 text-xs font-medium text-ink-soft"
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
