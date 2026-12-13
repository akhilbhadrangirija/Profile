'use client'

import type { ComponentType } from 'react'
import { ArrowUpRight, Check } from 'lucide-react'
import { SectionHeading } from '@/components/SectionHeading'
import { alsoBuilt, featuredProjects, type Project } from '@/lib/data'

function FoundersCard() {
  return (
    <div
      className="relative h-full overflow-hidden rounded-2xl border border-line bg-surface shadow-soft transition-shadow duration-300 group-hover:shadow-lift"
      aria-hidden="true"
    >
      <div className="flex items-center gap-1.5 border-b border-line px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
      </div>
      <div className="space-y-2 p-5">
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-ink">Hiring on FAH</span>
          <span className="rounded-full bg-accent-soft px-2 py-0.5 text-[0.65rem] font-semibold text-accent-ink">
            Curated
          </span>
        </div>
        {[
          ['Frontend Engineer', 'Remote'],
          ['Backend Engineer', 'Remote'],
          ['Product Designer', 'Remote'],
        ].map(([role, meta]) => (
          <div key={role} className="rounded-xl border border-line bg-surface-soft p-3">
            <p className="text-[0.8rem] font-medium text-ink">{role}</p>
            <p className="text-[0.7rem] text-ink-soft">{meta}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

function StoryBeeCard() {
  return (
    <div
      className="relative h-full overflow-hidden rounded-2xl border border-line bg-surface shadow-soft transition-shadow duration-300 group-hover:shadow-lift"
      aria-hidden="true"
    >
      <div className="flex items-center gap-1.5 border-b border-line px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
      </div>
      <div className="space-y-3 p-5">
        <div className="rounded-xl bg-gradient-to-br from-[#f97316] via-[#e11d48] to-[#7c3aed] p-4 text-white">
          <p className="text-[0.65rem] font-semibold uppercase tracking-wider opacity-90">
            The Moon Fox
          </p>
          <p className="text-xs font-medium leading-snug">
            A fox discovers a lantern in the night forest…
          </p>
          <div className="mt-3 h-1.5 w-3/4 rounded bg-white/30" />
          <div className="mt-1.5 h-1.5 w-1/2 rounded bg-white/30" />
        </div>
        <div className="flex items-center justify-between rounded-xl border border-line bg-surface-soft px-3 py-2">
          <span className="text-[0.7rem] text-ink-soft">Generating…</span>
          <span className="rounded-full bg-success/10 px-2 py-0.5 text-[0.65rem] font-semibold text-success">
            AI generated
          </span>
        </div>
      </div>
    </div>
  )
}

function PixlistCard() {
  return (
    <div
      className="relative h-full overflow-hidden rounded-2xl border border-line bg-surface shadow-soft transition-shadow duration-300 group-hover:shadow-lift"
      aria-hidden="true"
    >
      <div className="flex items-center gap-1.5 border-b border-line px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
      </div>
      <div className="space-y-2 p-5">
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-ink">Image jobs</span>
          <span className="rounded-full bg-accent-soft px-2 py-0.5 text-[0.65rem] font-semibold text-accent-ink">
            Shopify
          </span>
        </div>
        {[
          ['Linen shirt · 4 variants', 'Completed', 'bg-success/10 text-success'],
          ['Ceramic mug · lifestyle', 'Generating…', 'bg-accent-soft text-accent-ink'],
          ['Leather wallet · studio', 'Retrying 1/3', 'bg-surface text-ink-soft border border-line'],
        ].map(([name, status, tone]) => (
          <div
            key={name}
            className="flex items-center justify-between gap-3 rounded-xl border border-line bg-surface-soft p-3"
          >
            <div className="flex items-center gap-2.5">
              <span className="h-8 w-8 shrink-0 rounded-lg bg-gradient-to-br from-[#fde68a] to-[#f97316]" />
              <p className="text-[0.78rem] font-medium text-ink">{name}</p>
            </div>
            <span className={`shrink-0 rounded-full px-2 py-0.5 text-[0.62rem] font-semibold ${tone}`}>
              {status}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

function SwaivaCard() {
  const points = [62, 58, 66, 54, 49, 45, 41]
  const max = 70
  const path = points
    .map((v, i) => `${i === 0 ? 'M' : 'L'} ${(i / (points.length - 1)) * 100} ${100 - (v / max) * 100}`)
    .join(' ')
  return (
    <div
      className="relative h-full overflow-hidden rounded-2xl border border-line bg-surface shadow-soft transition-shadow duration-300 group-hover:shadow-lift"
      aria-hidden="true"
    >
      <div className="flex items-center gap-1.5 border-b border-line px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
      </div>
      <div className="space-y-3 p-5">
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-ink">HbA1c trend</span>
          <span className="rounded-full bg-success/10 px-2 py-0.5 text-[0.65rem] font-semibold text-success">
            On-device
          </span>
        </div>
        <div className="rounded-xl border border-line bg-surface-soft p-3">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-20 w-full">
            <path d={path} fill="none" stroke="currentColor" strokeWidth="2.5" vectorEffect="non-scaling-stroke" className="text-accent" />
          </svg>
        </div>
        <div className="rounded-xl border border-line bg-surface-soft px-3 py-2">
          <p className="text-[0.72rem] text-ink">Down 1.4 points since March.</p>
          <p className="text-[0.62rem] text-ink-soft">Source: 7 lab reports · encrypted locally</p>
        </div>
      </div>
    </div>
  )
}

function ForknfolioCard() {
  return (
    <div
      className="relative h-full overflow-hidden rounded-2xl border border-line bg-surface shadow-soft transition-shadow duration-300 group-hover:shadow-lift"
      aria-hidden="true"
    >
      <div className="flex items-center gap-1.5 border-b border-line px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
      </div>
      <div className="space-y-2 p-5">
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-ink">Table 12 · Order</span>
          <span className="flex items-center gap-1.5 rounded-full bg-success/10 px-2 py-0.5 text-[0.65rem] font-semibold text-success">
            <span className="h-1.5 w-1.5 rounded-full bg-success" />
            Live
          </span>
        </div>
        {[
          ['Masala dosa', '×2', '₹240'],
          ['Filter coffee', '×2', '₹80'],
          ['Paneer tikka', '×1', '₹220'],
        ].map(([item, qty, price]) => (
          <div
            key={item}
            className="flex items-center justify-between rounded-xl border border-line bg-surface-soft px-3 py-2.5"
          >
            <p className="text-[0.78rem] font-medium text-ink">
              {item} <span className="text-ink-soft">{qty}</span>
            </p>
            <p className="text-[0.72rem] text-ink-soft">{price}</p>
          </div>
        ))}
        <div className="flex items-center justify-between px-1 pt-1">
          <span className="text-[0.7rem] text-ink-soft">Sent to kitchen</span>
          <span className="text-[0.78rem] font-semibold text-ink">₹540</span>
        </div>
      </div>
    </div>
  )
}

const mockups: Record<string, ComponentType> = {
  foundersarehiring: FoundersCard,
  storybee: StoryBeeCard,
  pixlist: PixlistCard,
  swaiva: SwaivaCard,
  forknfolio: ForknfolioCard,
}

function FeaturedProjectCard({ project }: { project: Project }) {
  const Mockup = mockups[project.id] ?? FoundersCard

  return (
    <article className="group grid overflow-hidden rounded-3xl border border-line bg-surface shadow-soft transition-shadow duration-300 hover:shadow-lift lg:grid-cols-2">
        <div className="relative p-3 lg:p-4">
          <Mockup />
        </div>
        <div className="flex flex-col justify-center p-7 lg:p-10">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent-ink">
              {project.tag ?? 'Live Product'}
            </span>
            {project.metric && (
              <span className="rounded-full border border-line px-3 py-1 text-xs font-medium text-ink-soft">
                {project.metric}
              </span>
            )}
          </div>
          <h3 className="mt-4 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            {project.title}
          </h3>
          <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-soft">
            {project.description}
          </p>
          <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2.5">
            {(project.responsibilities ?? []).map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-ink-soft">
                <Check size={15} className="mt-0.5 shrink-0 text-accent-ink" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap items-center gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-line px-2.5 py-1 text-xs font-medium text-ink-soft"
              >
                {tech}
              </span>
            ))}
          </div>
          <a
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex w-fit items-center gap-1.5 rounded-full border border-ink/20 px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-ink hover:bg-surface-soft"
          >
            Visit Website
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
      </div>
    </article>
  )
}

export function FeaturedWork() {
  return (
    <section id="projects" className="scroll-mt-24 py-20 lg:py-28">
      <div className="container-page">
        <SectionHeading
          title="Launched products, not just demos"
          description="Products I've built and shipped at Lightrains and on my own, all live today. UI previews are illustrative; the real products are one click away."
        />
        <div className="mt-14 space-y-8">
          {featuredProjects.map((project) => (
            <FeaturedProjectCard key={project.id} project={project} />
          ))}
        </div>
        <div className="mt-12">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-ink-soft">Also built</h3>
          <div className="mt-4 grid gap-5 md:grid-cols-2">
            {alsoBuilt.map((item) => (
              <article key={item.title} className="rounded-2xl border border-line bg-surface p-6 shadow-soft">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-lg font-semibold tracking-tight text-ink">{item.title}</h4>
                  <span className="rounded-full border border-line px-3 py-1 text-xs font-medium text-ink-soft">
                    {item.metric}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{item.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.stack.map((tech) => (
                    <span key={tech} className="rounded-full bg-surface-soft px-2.5 py-1 text-xs font-medium text-ink-soft">
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
