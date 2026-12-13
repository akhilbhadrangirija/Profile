'use client'

import { ArrowRight } from 'lucide-react'
import { SectionHeading } from '@/components/SectionHeading'
import { designProcess, experience } from '@/lib/data'

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 border-t border-line bg-surface-soft py-20 lg:py-28">
      <div className="container-page">
        <SectionHeading
          title="A track record of shipping"
          description="From client projects to leading frontend for a product team: architecture, performance, testing and delivery."
        />

        <div className="mx-auto mt-14 max-w-3xl">
          <ol className="relative space-y-10 border-l border-line pl-8">
            {experience.map((job) => (
              <li key={job.company} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[2.35rem] top-1.5 h-3 w-3 rounded-full border-2 border-accent bg-surface"
                />
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="text-lg font-semibold tracking-tight text-ink">
                    {job.company}
                  </h3>
                  <span className="text-sm font-medium text-accent-ink">{job.period}</span>
                </div>
                <p className="mt-0.5 text-sm font-medium text-ink-soft">{job.role}</p>
                <ul className="mt-4 grid gap-2.5">
                  {job.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-2 text-sm text-ink-soft">
                      <ArrowRight size={14} className="mt-1 shrink-0 text-accent-ink" aria-hidden="true" />
                      {highlight}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-16 border-t border-line pt-10">
          <h3 className="text-center text-xl font-semibold tracking-tight text-ink">
            From first sketch to launch
          </h3>
          <ol className="mx-auto mt-6 flex max-w-4xl flex-wrap items-center justify-center gap-2">
            {designProcess.map((step, i) => (
              <li key={step} className="flex items-center gap-2">
                <span className="rounded-full border border-line bg-surface px-4 py-2 text-sm font-medium text-ink">
                  {step}
                </span>
                {i < designProcess.length - 1 && (
                  <ArrowRight size={14} className="text-ink-soft/60" aria-hidden="true" />
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
