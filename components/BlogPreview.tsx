import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { getAllBlogs } from '@/lib/markdown'

export function BlogPreview() {
  const blogs = getAllBlogs().slice(0, 3)

  if (blogs.length === 0) return null

  return (
    <section className="py-20 lg:py-28">
      <div className="container-page">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-2xl font-semibold tracking-[-0.02em] text-ink sm:text-3xl">
            Writing about what I build
          </h2>
          <Link
            href="/blogs"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-ink hover:underline"
          >
            All posts <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {blogs.map((blog) => (
            <Link
              key={blog.id}
              href={`/blogs/${blog.id}`}
              className="group flex h-full flex-col rounded-2xl border border-line bg-surface p-6 shadow-soft transition-all hover:-translate-y-1 hover:shadow-lift"
            >
              <p className="text-xs font-medium text-ink-soft">{blog.date}</p>
              <h3 className="mt-3 text-lg font-semibold leading-snug tracking-tight text-ink group-hover:text-accent-ink">
                {blog.title}
              </h3>
              <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-ink-soft">
                {blog.excerpt}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {(blog.tags ?? []).slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-surface-soft px-2.5 py-1 text-xs font-medium text-ink-soft"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <span className="mt-auto flex items-center gap-1.5 pt-5 text-sm font-semibold text-accent-ink">
                Read <ArrowUpRight size={14} aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
