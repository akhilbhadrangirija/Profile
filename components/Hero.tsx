'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Download, MapPin, Sparkles } from 'lucide-react'
import { identity } from '@/lib/data'

const float = (reduce: boolean | null, duration: number, y: number) =>
  reduce
    ? {}
    : {
        animate: { y: [0, y, 0] },
        transition: { duration, repeat: Infinity, ease: 'easeInOut' as const },
      }

export function Hero() {
  const reduce = useReducedMotion()

  return (
    <section id="top" className="relative overflow-hidden pt-28 md:pt-36">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(60rem 30rem at 80% -10%, rgba(37,99,235,0.08), transparent 60%), radial-gradient(40rem 24rem at 0% 20%, rgba(37,99,235,0.05), transparent 60%)',
        }}
      />

      <div className="container-page relative grid items-center gap-14 pb-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:pb-28">
        <div>
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center gap-2"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface-soft px-3 py-1.5 text-sm font-medium text-ink-soft">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
              </span>
              {identity.availability}
            </span>
            <span className="inline-flex items-center gap-1.5 text-sm text-ink-soft">
              <MapPin size={14} aria-hidden="true" />
              {identity.location}
            </span>
          </motion.div>

          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 text-balance text-[2.6rem] font-semibold leading-[1.04] tracking-[-0.035em] text-ink sm:text-6xl lg:text-[4.25rem]"
          >
            Senior Frontend Engineer
            <br />
            <span className="text-ink-soft">&amp; Product Builder.</span>
          </motion.h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft md:text-xl"
          >
            Hi, I&apos;m {identity.name}. For 6+ years I&apos;ve built fast, production
            web apps with React, Next.js and TypeScript, and lately AI-enabled web and
            mobile products that real people use every day.
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-[0.95rem] font-semibold text-white transition-all hover:opacity-90 hover:shadow-lift"
            >
              View Projects
              <ArrowRight
                size={16}
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-0.5"
              />
            </a>
            <a
              href={`mailto:${identity.email}?subject=Resume%20Request`}
              className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-6 py-3 text-[0.95rem] font-semibold text-ink transition-colors hover:border-ink/30 hover:bg-surface-soft"
            >
              <Download size={16} aria-hidden="true" />
              Request Resume
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto mt-14 w-full max-w-md lg:mt-0 lg:block"
          aria-hidden="true"
        >
          <motion.div
            {...float(reduce, 7, -10)}
            className="relative z-10 overflow-hidden rounded-2xl border border-line bg-surface shadow-lift"
          >
            <div className="flex items-center gap-1.5 border-b border-line px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
              <span className="ml-2 flex-1 rounded-md bg-surface-soft px-3 py-1 text-xs text-ink-soft">
                foundersarehiring.com
              </span>
            </div>
            <div className="space-y-2.5 p-5">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-ink">Hiring on FAH</span>
                <span className="rounded-full bg-accent-soft px-2 py-0.5 text-[0.65rem] font-semibold text-accent-ink">
                  Curated
                </span>
              </div>
              {[
                ['Senior Frontend Engineer', 'Remote · Full-time'],
                ['Product Designer', 'Remote · Full-time'],
                ['Founding Engineer', 'San Francisco · Hybrid'],
              ].map(([role, meta]) => (
                <div
                  key={role}
                  className="rounded-xl border border-line bg-surface-soft p-3"
                >
                  <p className="text-[0.82rem] font-medium text-ink">{role}</p>
                  <p className="text-[0.72rem] text-ink-soft">{meta}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            {...float(reduce, 9, 8)}
            className="absolute -right-6 -top-6 z-20 hidden w-44 rounded-2xl border border-line bg-surface p-4 shadow-lift lg:block"
          >
            <div className="rounded-lg bg-gradient-to-br from-accent to-[#7c3aed] p-3 text-white">
              <p className="text-[0.65rem] font-semibold uppercase tracking-wider opacity-90">
                StoryBee
              </p>
              <p className="text-xs font-medium leading-snug">
                Turn any idea into a visual story
              </p>
            </div>
            <div className="mt-3 space-y-1.5">
              <div className="h-1.5 w-full rounded bg-surface-soft" />
              <div className="h-1.5 w-4/5 rounded bg-surface-soft" />
            </div>
          </motion.div>

          <motion.div
            {...float(reduce, 8, 6)}
            className="absolute -bottom-5 -left-8 z-20 hidden items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-xs font-semibold text-ink shadow-soft lg:flex"
          >
            <Sparkles size={14} className="text-accent-ink" aria-hidden="true" />
            Product Hunt launches
          </motion.div>

          <p className="mt-4 text-center text-xs text-ink-soft">
            Illustrative UI preview — visit the live products for real listings.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
