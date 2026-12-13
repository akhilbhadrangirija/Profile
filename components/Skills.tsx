'use client'

import { Brain, Code2, Layers, Server, Smartphone } from 'lucide-react'
import { SectionHeading } from '@/components/SectionHeading'
import { skillGroups } from '@/lib/data'

const icons = [Code2, Layers, Server, Brain, Smartphone]

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 py-20 lg:py-28">
      <div className="container-page">
        <SectionHeading
          title="A full-stack toolkit, frontend first"
          description="Categorized by where they fit in the build — no progress bars, just what I reach for."
        />

        <div className="mx-auto mt-14 grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, i) => {
            const Icon = icons[i % icons.length]
            return (
              <div key={group.title} className="h-full rounded-2xl border border-line bg-surface p-6 shadow-soft">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-accent-ink">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <h3 className="text-base font-semibold text-ink">{group.title}</h3>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full bg-surface-soft px-3.5 py-1.5 text-sm font-medium text-ink-soft"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
