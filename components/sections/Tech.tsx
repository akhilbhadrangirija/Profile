'use client'

import { motion } from 'framer-motion'
import { Boxes } from 'lucide-react'
import { CountUp, Reveal, RevealWords, SectionTag } from '@/components/site/motion'
import { tools } from '@/lib/data'

const ease = [0.22, 1, 0.36, 1] as const

export function Tech() {
  return (
    <section id="tech" className="scroll-mt-0 py-[72px]">
      <SectionTag icon={<Boxes />}>Tech Stack</SectionTag>
      <h2 className="mt-6 font-display text-[2.2rem] font-normal leading-[1.15] tracking-[-0.03em] text-ink sm:text-[2.4rem]">
        <RevealWords text="See how my tools turn ideas into shipped products" />
      </h2>

      <ul className="mt-10">
        {tools.map((t, i) => (
          <Reveal as="li" key={t.name} delay={i * 0.06} className="border-b border-line last:border-0">
            <div className="grid items-center gap-4 py-6 sm:grid-cols-[1.15fr_1fr] sm:gap-6">
              <div className="flex items-center gap-4">
                <span
                  className="glass flex h-14 w-14 shrink-0 items-center justify-center rounded-full font-mono text-[0.95rem] font-semibold"
                  style={{ color: t.tint }}
                >
                  {t.mark}
                </span>
                <div>
                  <p className="text-[1.02rem] font-medium text-ink">{t.name}</p>
                  <p className="text-[0.9rem] text-ink-56">{t.note}</p>
                </div>
              </div>
              <div className="glass relative h-12 overflow-hidden rounded-full p-1" role="meter" aria-valuenow={t.level} aria-valuemin={0} aria-valuemax={100} aria-label={`${t.name} proficiency`}>
                <motion.div
                  className="flex h-full items-center justify-end rounded-full bg-gradient-to-r from-ink/5 to-ink/20 pr-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]"
                  initial={{ width: '12%' }}
                  whileInView={{ width: `${t.level}%` }}
                  viewport={{ once: true, margin: '0px 0px -15% 0px' }}
                  transition={{ duration: 1.6, delay: 0.2 + i * 0.08, ease }}
                >
                  <span className="glass rounded-full px-3 py-1.5 font-mono text-xs text-ink">
                    <CountUp to={t.level} suffix="%" />
                  </span>
                </motion.div>
              </div>
            </div>
          </Reveal>
        ))}
      </ul>
    </section>
  )
}
