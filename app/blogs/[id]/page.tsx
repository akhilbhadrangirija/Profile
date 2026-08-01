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
    <div className="pt-28 pb-24">
      <div className="container-page max-w-3xl">
        <Link
          href="/blogs"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-ink hover:underline"
        >
          <ArrowLeft size={15} aria-hidden="true" />
          All posts
        </Link>

        <article className="mt-8">
          <header>
            <h1 className="text-balance text-3xl font-semibold leading-tight tracking-[-0.03em] text-ink sm:text-4xl">
              {blog.title}
            </h1>
            <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-ink-soft">
              <span className="font-medium text-ink">{blog.author}</span>
              <span aria-hidden="true">•</span>
              <span>{blog.date}</span>
            </div>
            {blog.tags && blog.tags.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-2">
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
          </header>

          <hr className="my-8 border-line" />

          <div
            className="prose-article"
            dangerouslySetInnerHTML={{ __html: blog.contentHtml }}
          />

          <hr className="mt-12 border-line" />

          <div className="mt-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <p className="text-sm text-ink-soft">
              Written by {identity.fullName}
            </p>
            <Link
              href={`mailto:${identity.email}?subject=Re:%20${encodeURIComponent(blog.title)}`}
              className="inline-flex items-center gap-1.5 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-surface transition-opacity hover:opacity-85"
            >
              Reply to {identity.name.split(' ')[0]}
            </Link>
          </div>
        </article>
      </div>
    </div>
  )
}
