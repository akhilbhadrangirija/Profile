'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { Globe } from 'lucide-react'
import { Logo } from '@/components/site/Logo'
import { CountUp } from '@/components/site/motion'
import { featuredProjects, identity } from '@/lib/data'

const ease = [0.22, 1, 0.36, 1] as const

type Piece = { text: string; style?: 'accent' | 'glass' }
const HEADLINE: Piece[] = [
  { text: 'I’m' },
  { text: 'building' },
  { text: 'products', style: 'accent' },
  { text: '& interfaces', style: 'glass' },
  { text: 'that' },
  { text: 'people' },
  { text: 'love' },
]

function Headline() {
  const reduce = useReducedMotion()
  return (
    <h1
      className="font-display text-[2.5rem] font-medium leading-[1.14] tracking-[-0.035em] text-ink sm:text-[clamp(2.6rem,4.1vw,3.6rem)]"
      aria-label="I’m building products and interfaces that people love"
    >
      {HEADLINE.map((piece, i) => (
        <motion.span
          key={piece.text}
          aria-hidden="true"
          className="mr-[0.22em] inline-block align-middle"
          initial={reduce ? false : { opacity: 0, y: 28, filter: 'blur(12px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.9, delay: 0.35 + i * 0.08, ease }}
        >
          {piece.style === 'accent' ? (
            <span className="accent-pill inline-block rounded-full px-[0.3em] pb-[0.06em]">{piece.text}</span>
          ) : piece.style === 'glass' ? (
            <span className="glass inline-block rounded-full px-[0.3em] pb-[0.06em] text-accent-text">{piece.text}</span>
          ) : (
            piece.text
          )}
        </motion.span>
      ))}
    </h1>
  )
}

function CircularBadge() {
  const text = 'FRONTEND ENGINEER • PRODUCT BUILDER • '
  return (
    <div className="glass glass-blur relative flex h-[168px] w-[168px] items-center justify-center rounded-full bg-[var(--bg)] sm:h-[190px] sm:w-[190px]">
      <svg viewBox="0 0 200 200" className="spin-slow absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <path id="circlePath" d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" />
        </defs>
        <text className="fill-ink" style={{ fontSize: 15, letterSpacing: 4.2, fontFamily: 'var(--font-grotesk)' }}>
          <textPath href="#circlePath">{text}</textPath>
        </text>
      </svg>
      {/* Wireframe rings */}
      <motion.svg
        viewBox="0 0 80 80"
        className="h-16 w-16 text-ink-72"
        animate={{ rotate: [0, -12, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden="true"
      >
        {[0, 1, 2, 3, 4].map((i) => (
          <ellipse key={i} cx={30 + i * 5} cy="40" rx="12" ry="26" fill="none" stroke="currentColor" strokeWidth="1.1" transform={`rotate(-18 ${30 + i * 5} 40)`} />
        ))}
      </motion.svg>
    </div>
  )
}

function Ribbon() {
  const reduce = useReducedMotion()
  return (
    <div className="relative -mx-4 mt-4 h-[230px] sm:mx-0 sm:h-[250px]" aria-hidden="true">
      <svg viewBox="0 0 640 250" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id="ribbon" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="var(--accent)" stopOpacity="0" />
            <stop offset="0.35" stopColor="var(--accent)" stopOpacity="0.55" />
            <stop offset="1" stopColor="var(--accent)" />
          </linearGradient>
        </defs>
        <motion.path
          d="M-10 170 C 90 150, 160 230, 260 200 S 380 90, 470 110"
          fill="none"
          stroke="url(#ribbon)"
          strokeWidth="36"
          strokeLinecap="round"
          initial={reduce ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.8, delay: 0.9, ease: [0.65, 0, 0.35, 1] }}
        />
      </svg>
      <motion.div
        className="absolute right-[4%] top-1/2 -translate-y-1/2 sm:right-[10%]"
        initial={reduce ? false : { scale: 0.6, opacity: 0, rotate: -40 }}
        animate={{ scale: 1, opacity: 1, rotate: 0 }}
        transition={{ duration: 1.1, delay: 1.9, ease }}
      >
        <CircularBadge />
      </motion.div>
    </div>
  )
}

export function Intro() {
  const names = [...featuredProjects.map((p) => p.title), 'Lightrains', 'NFT Marketplace']
  return (
    <section id="home" className="scroll-mt-0 pb-16 pt-10 lg:pt-16">
      <span id="top" className="absolute top-0" aria-hidden="true" />
      <motion.div
        className="flex items-center gap-4"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.15, ease }}
      >
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-[#141414]">
          <Logo size={30} />
        </span>
        <div>
          <p className="text-[1.05rem] font-medium text-ink">{identity.name}</p>
          <p className="text-[0.92rem] text-ink-56">{identity.role}</p>
        </div>
      </motion.div>

      <div className="mt-12 lg:mt-14">
        <Headline />
      </div>

      <Ribbon />

      <motion.dl
        className="mt-2 flex gap-12"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 1.4, ease }}
      >
        {[
          { n: 6, s: '+', l: 'Years of experience' },
          { n: featuredProjects.length, s: '', l: 'Launched products' },
        ].map((stat) => (
          <div key={stat.l} className="flex flex-col-reverse">
            <dt className="mt-2 text-[0.95rem] text-ink-56">{stat.l}</dt>
            <dd className="font-display text-[3.4rem] font-normal leading-none tracking-[-0.03em] text-ink">
              <CountUp to={stat.n} suffix={stat.s} />
            </dd>
          </div>
        ))}
      </motion.dl>

      <motion.div
        className="mt-16"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.7 }}
      >
        <p className="flex items-center gap-2.5 text-[0.95rem] text-ink-72">
          <Globe size={18} aria-hidden="true" />
          Products I&apos;ve shipped <span className="font-mono text-ink-40">(2019–now©)</span>
        </p>
        <div className="marquee-mask mt-6 overflow-hidden" aria-hidden="true">
          <div className="marquee flex w-max gap-10">
            {[...names, ...names].map((n, i) => (
              <span key={i} className="flex items-center gap-10 font-display text-2xl tracking-[-0.02em] text-ink-40">
                {n}
                <span className="text-accent-text">✦</span>
              </span>
            ))}
          </div>
        </div>
        <ul className="sr-only">
          {names.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
      </motion.div>
    </section>
  )
}
