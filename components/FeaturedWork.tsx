'use client'

import type { ComponentType } from 'react'
import { ArrowUpRight, Check } from 'lucide-react'
import { SectionHeading } from '@/components/SectionHeading'
import { featuredProjects, type Project } from '@/lib/data'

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

const mockups: Record<string, ComponentType> = {
  foundersarehiring: FoundersCard,
  storybee: StoryBeeCard,
}

function FeaturedProjectCard({ project }: { project: Project }) {
  const Mockup = mockups[project.id] ?? FoundersCard

  return (
    <article className="group grid overflow-hidden rounded-3xl border border-line bg-surface shadow-soft transition-shadow duration-300 hover:shadow-lift lg:grid-cols-2">
        <div className="relative p-3 lg:p-4">
          <Mockup />
        </div>
        <div className="flex flex-col justify-center p-7 lg:p-10">
          <div className="flex items-center gap-3">
            <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent-ink">
              {project.tag ?? 'Live Product'}
            </span>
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
          description="Two products I helped build and ship — live on the internet today. UI previews are illustrative; the real products are one click away."
        />
        <div className="mt-14 space-y-8">
          {featuredProjects.map((project) => (
            <FeaturedProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}
