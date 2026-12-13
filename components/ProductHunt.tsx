'use client'

import { ArrowUpRight, Rocket } from 'lucide-react'
import { SectionHeading } from '@/components/SectionHeading'
import { productHunt } from '@/lib/data'

export function ProductHunt() {
  return (
    <section className="border-y border-line bg-surface-soft py-20 lg:py-24">
      <div className="container-page">
        <SectionHeading
          title="Building products, not just websites"
          description="I care about what happens after launch — real users, real feedback, real iterations."
        />

        <div className="mx-auto mt-12 grid max-w-4xl gap-5 sm:grid-cols-2">
          {productHunt.map((launch) => (
            <a
                key={launch.name}
                href={launch.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col justify-between rounded-2xl border border-line bg-surface p-6 shadow-soft transition-all hover:-translate-y-1 hover:shadow-lift"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-accent-ink">
                    <Rocket size={18} aria-hidden="true" />
                  </span>
                  <ArrowUpRight
                    size={18}
                    className="text-ink-soft transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
                    aria-hidden="true"
                  />
                </div>
                <div className="mt-6">
                  <h3 className="text-lg font-semibold tracking-tight text-ink">
                    {launch.name}
                  </h3>
                  <p className="mt-1 text-sm text-ink-soft">{launch.blurb}</p>
                </div>
              </a>
          ))}
        </div>
      </div>
    </section>
  )
}
