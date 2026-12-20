'use client'

import { ChartNoAxesColumn } from 'lucide-react'
import Image from 'next/image'
import { CountUp, Reveal, RevealWords, SectionTag } from '@/components/site/motion'
import { identity, impact } from '@/lib/data'

export function Impact() {
  return (
    <section id="impact" className="scroll-mt-0 py-[72px]">
      <SectionTag icon={<ChartNoAxesColumn />}>Impact</SectionTag>

      <div className="mt-6 grid gap-8 sm:grid-cols-[1.15fr_1fr] sm:items-start">
        <div>
          <h2 className="font-display text-[2.2rem] font-normal leading-[1.15] tracking-[-0.03em] text-ink-72">
            <RevealWords text="Numbers from shipped work" />
          </h2>
          <dl className="mt-10 grid grid-cols-2 gap-8">
            {impact.map((s) => (
              <Reveal key={s.label} className="flex flex-col-reverse">
                <dt className="mt-3 text-[0.92rem] leading-snug text-ink-56">{s.label}</dt>
                <dd className="font-display text-[2.8rem] font-normal leading-none tracking-[-0.03em] text-ink">
                  <CountUp to={s.value} suffix={s.suffix} />
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>
        <Reveal delay={0.1} className="glass rounded-[24px] p-1">
          <div className="relative aspect-[4/4.2] overflow-hidden rounded-[20px] bg-card">
            <Image
              src="/images/workspace.webp"
              alt="Working late at a desk lit by an orange lamp"
              fill
              sizes="(min-width: 1024px) 320px, 100vw"
              className="object-cover object-[35%_center]"
            />
          </div>
        </Reveal>
      </div>

      <Reveal className="mt-14">
        <span className="font-serif text-6xl leading-none text-accent-text" aria-hidden="true">
          “
        </span>
        <blockquote className="-mt-4 font-display text-[1.55rem] leading-[1.4] tracking-[-0.02em] text-ink-72 sm:text-[1.75rem]">
          <RevealWords
            stagger={0.025}
            text="I care most about the first three seconds: how fast something appears, how clear it feels, and whether people come back tomorrow."
          />
        </blockquote>
        <p className="mt-6 text-[0.95rem] font-medium text-ink">{identity.name}</p>
        <p className="text-sm text-ink-40">How I measure the work</p>
      </Reveal>
    </section>
  )
}
