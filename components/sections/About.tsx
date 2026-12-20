'use client'

import { ArrowUpRight, UserRound } from 'lucide-react'
import { Reveal, RevealWords, SectionTag } from '@/components/site/motion'
import { featuredProjects, identity } from '@/lib/data'

export function About() {
  return (
    <section id="about" className="scroll-mt-0 py-[72px]">
      <SectionTag icon={<UserRound />}>About</SectionTag>
      <h2 className="mt-6 font-display text-[2.4rem] font-normal leading-tight tracking-[-0.03em] text-ink">
        <RevealWords text="Behind the interfaces" />
      </h2>

      <div className="mt-8 space-y-6 text-[1.02rem] leading-relaxed text-ink-72">
        <Reveal>
          <p>
            I don&apos;t believe in shipping demos. To me, frontend engineering isn&apos;t about
            making screens look right; it&apos;s about making products feel instant, obvious and
            trustworthy.
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          <p>
            I&apos;m {identity.name}, a senior frontend engineer in {identity.location.split(',')[0]}{' '}with
            6+ years building production React and Next.js apps. I&apos;ve led frontend architecture
            for a 7-person team, improved Core Web Vitals by ~30% across three products, and built
            AI products from streaming LLM interfaces to on-device models.
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <p>
            I work best where product and engineering meet: picking the right rendering strategy,
            building the design system, and caring about the first three seconds a person spends
            with what we made.
          </p>
        </Reveal>
      </div>

      <ul className="mt-12 border-t border-line">
        {featuredProjects.map((p, i) => (
          <Reveal as="li" key={p.id} delay={i * 0.05} className="border-b border-line">
            <a
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start justify-between gap-6 py-6 transition-[padding] duration-500 hover:pl-3"
            >
              <span>
                <span className="block font-display text-[1.35rem] tracking-[-0.02em] text-ink transition-colors group-hover:text-accent-text">
                  {p.title}
                </span>
                <span className="mt-1.5 block text-[0.92rem] text-ink-56">{p.tag}</span>
              </span>
              <span className="flex items-center gap-3 pt-1">
                {p.metric && <span className="hidden text-[0.85rem] text-ink-40 sm:inline">{p.metric}</span>}
                <ArrowUpRight
                  size={20}
                  className="text-ink-40 transition-all duration-500 group-hover:rotate-45 group-hover:text-accent-text"
                  aria-hidden="true"
                />
              </span>
            </a>
          </Reveal>
        ))}
      </ul>
    </section>
  )
}
