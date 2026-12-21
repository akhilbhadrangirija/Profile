import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { getAllBlogIds, getBlogData } from '@/lib/markdown'
import { identity } from '@/lib/data'

type Props = {
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const blog = await getBlogData(id)
  return {
    title: blog.title,
    description: blog.excerpt,
    openGraph: {
      type: 'article',
      title: blog.title,
      description: blog.excerpt,
    },
  }
}

export function generateStaticParams() {
  return getAllBlogIds()
}

export default async function BlogPostPage({ params }: Props) {
  const { id } = await params
  let blog
  try {
    blog = await getBlogData(id)
  } catch {
    notFound()
  }

  return (
    <div className="pb-8 pt-16 lg:pt-24">
      <div className="mx-auto max-w-[720px]">
        <Link
          href="/blogs"
          className="glass inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium text-ink transition-colors hover:text-accent-text"
        >
          <ArrowLeft size={15} aria-hidden="true" />
          All posts
        </Link>

        <article className="mt-8">
          <header>
            <h1 className="text-balance font-display text-[2.4rem] font-normal leading-[1.08] tracking-[-0.035em] text-ink sm:text-[3.4rem]">
              {blog.title}
            </h1>
            <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-ink-56">
              <span className="font-medium text-ink">{blog.author}</span>
              <span aria-hidden="true">•</span>
              <span>{blog.date}</span>
            </div>
            {blog.tags && blog.tags.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-2">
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
          </header>

          <hr className="my-8 border-line" />

          <div
            className="prose-article"
            dangerouslySetInnerHTML={{ __html: blog.contentHtml }}
          />

          <hr className="mt-12 border-line" />

          <div className="mt-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <p className="text-sm text-ink-56">
              Written by {identity.fullName}
            </p>
            <Link
              href={`mailto:${identity.email}?subject=Re:%20${encodeURIComponent(blog.title)}`}
              className="accent-pill inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-medium"
            >
              Reply to {identity.name.split(' ')[0]}
            </Link>
          </div>
        </article>
      </div>
    </div>
  )
}
