'use client'

import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { additionalProjects } from '@/lib/data'

export function AdditionalProjects() {
  return (
    <section className="border-t border-line bg-surface-soft py-20 lg:py-24">
      <div className="container-page">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-2xl font-semibold tracking-[-0.02em] text-ink sm:text-3xl">
            More things I&apos;ve built
          </h2>
          <a
            href="https://github.com/akhilbhadrangirija"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-ink hover:underline"
          >
            GitHub profile <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {additionalProjects.map((project) => (
            <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-soft transition-all hover:-translate-y-1 hover:shadow-lift"
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-surface-soft">
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt={`${project.title} preview`}
                      fill
                      sizes="(max-width: 640px) 100vw, 32rem"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center bg-gradient-to-br from-accent-soft to-surface-soft" />
                  )}
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-semibold tracking-tight text-ink">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                    {project.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-line px-2.5 py-1 text-xs font-medium text-ink-soft"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </a>
          ))}
        </div>
      </div>
    </section>
  )
}
