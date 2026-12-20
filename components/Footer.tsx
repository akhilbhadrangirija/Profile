'use client'

import { motion } from 'framer-motion'
import { Logo } from '@/components/site/Logo'
import { Reveal } from '@/components/site/motion'
import { identity } from '@/lib/data'

export function Footer() {
  return (
    <footer className="py-[72px]">
      <Reveal>
        <blockquote className="font-serif text-[1.5rem] leading-snug text-ink-72 sm:text-[1.7rem]">
          “Make it work, make it right, make it fast.”
        </blockquote>
        <p className="mt-2 text-right font-serif text-[1.2rem] text-ink-56">Kent Beck</p>
      </Reveal>
      <div className="mt-12 h-px bg-line" />

      <div className="relative mt-12 overflow-hidden">
        <div className="flex items-center justify-between gap-4">
          <motion.p
            className="font-display text-[4.5rem] font-medium leading-none tracking-[-0.05em] text-ink-72 sm:text-[6.5rem]"
            initial={{ opacity: 0, y: 40, filter: 'blur(12px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            {identity.name}
          </motion.p>
          <a href="#top" aria-label="Back to top" className="glass hidden h-16 w-16 shrink-0 items-center justify-center rounded-full text-ink-72 transition-transform duration-500 hover:-rotate-12 sm:flex">
            <Logo size={30} />
          </a>
        </div>
        <div className="mt-2 flex items-end justify-between gap-4">
          <p className="pb-3 text-sm leading-relaxed text-ink-56">
            All rights reserved
            <br />© {new Date().getFullYear()} {identity.name} Portfolio
          </p>
          <motion.p
            className="text-stroke font-display text-[5rem] font-normal leading-[0.85] tracking-[-0.04em] sm:text-[8rem]"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden="true"
          >
            Folio
          </motion.p>
        </div>
      </div>
    </footer>
  )
}
