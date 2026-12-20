'use client'

import { motion, useScroll, useSpring } from 'framer-motion'
import { useRef } from 'react'
import { BriefcaseBusiness } from 'lucide-react'
import { Reveal, SectionTag } from '@/components/site/motion'
import { timeline } from '@/lib/data'

export function Timeline() {
  const ref = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 60%', 'end 60%'] })
  const fill = useSpring(scrollYProgress, { stiffness: 100, damping: 30 })

  return (
    <section id="experience" className="scroll-mt-0 py-[72px]">
      <SectionTag icon={<BriefcaseBusiness />}>Education &amp; Experience</SectionTag>

      <ol ref={ref} className="relative mt-10">
        {/* rail + scroll-linked fill */}
        <span className="absolute bottom-0 left-[7px] top-0 w-px bg-line sm:left-[151px]" aria-hidden="true" />
        <motion.span
          className="absolute left-[7px] top-0 h-full w-[2px] origin-top -translate-x-[0.5px] bg-accent sm:left-[151px]"
          style={{ scaleY: fill }}
          aria-hidden="true"
        />
        {timeline.map((item, i) => (
          <li key={item.title} className="relative grid gap-3 pb-16 pl-10 last:pb-4 sm:grid-cols-[120px_1fr] sm:gap-16 sm:pl-0">
            <Reveal className="font-mono text-[0.92rem] text-ink-56 sm:pt-1">{item.period}</Reveal>
            <motion.span
              className="absolute left-0 top-1.5 h-[15px] w-[15px] rounded-full border-[3px] border-[var(--bg)] sm:left-[144px]"
              initial={{ backgroundColor: 'var(--ink-24)' }}
              whileInView={{ backgroundColor: 'var(--accent)', scale: [1, 1.35, 1] }}
              viewport={{ margin: '0px 0px -40% 0px', once: true }}
              transition={{ duration: 0.6 }}
              aria-hidden="true"
            />
            <Reveal delay={0.08 + i * 0.02}>
              <span className="glass flex h-11 w-11 items-center justify-center rounded-xl font-display text-lg text-ink">
                {item.mark}
              </span>
              <h3 className="mt-5 text-[1.1rem] font-medium leading-snug text-ink">{item.title}</h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-56">{item.description}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  )
}
