'use client'

import Link from 'next/link'
import { ArrowUpRight, PenLine } from 'lucide-react'
import { Reveal, RevealWords, SectionTag } from '@/components/site/motion'

type Post = { id: string; title: string; date: string; tags?: string[] }

export function Writing({ posts }: { posts: Post[] }) {
  if (!posts.length) return null
  return (
    <section id="writing" className="scroll-mt-0 py-[72px]">
      <SectionTag icon={<PenLine />}>Writing</SectionTag>
      <h2 className="mt-6 font-display text-[2.2rem] font-normal leading-tight tracking-[-0.03em] text-ink">
        <RevealWords text="Notes on what I build" />
      </h2>
      <ul className="mt-8 border-t border-line">
        {posts.map((post, i) => (
          <Reveal as="li" key={post.id} delay={i * 0.05} className="border-b border-line">
            <Link href={`/blogs/${post.id}`} className="group flex items-start justify-between gap-6 py-6 transition-[padding] duration-500 hover:pl-3">
              <span>
                <span className="block font-display text-[1.25rem] leading-snug tracking-[-0.02em] text-ink transition-colors group-hover:text-accent-text">
                  {post.title}
                </span>
                <span className="mt-1.5 block text-[0.9rem] text-ink-56">{post.tags?.slice(0, 2).join(' · ')}</span>
              </span>
              <span className="flex shrink-0 items-center gap-3 pt-1">
                <span className="font-mono text-[0.85rem] text-ink-40">{post.date.slice(0, 4)}</span>
                <ArrowUpRight size={20} className="text-ink-40 transition-all duration-500 group-hover:rotate-45 group-hover:text-accent-text" aria-hidden="true" />
              </span>
            </Link>
          </Reveal>
        ))}
      </ul>
      <Reveal className="mt-6">
        <Link href="/blogs" className="glass inline-flex rounded-full px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:text-accent-text">
          All posts
        </Link>
      </Reveal>
    </section>
  )
}
