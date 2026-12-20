'use client'

import Image from 'next/image'
import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { ArrowUpRight, FileText } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '@/components/BrandIcons'
import { Logo } from '@/components/site/Logo'
import { useWorkFocus } from '@/components/site/Shell'
import { featuredProjects, identity } from '@/lib/data'

const ease = [0.22, 1, 0.36, 1] as const
const WORDS = ['Akhil', 'an Engineer', 'a Builder']

function Typewriter() {
  const [word, setWord] = useState(0)
  const [len, setLen] = useState(WORDS[0].length)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const full = WORDS[word]
    let delay = deleting ? 45 : 95
    if (!deleting && len === full.length) delay = 1800
    if (deleting && len === 0) delay = 300
    const id = setTimeout(() => {
      if (!deleting && len === full.length) setDeleting(true)
      else if (deleting && len === 0) {
        setDeleting(false)
        setWord((w) => (w + 1) % WORDS.length)
      } else setLen((l) => l + (deleting ? -1 : 1))
    }, delay)
    return () => clearTimeout(id)
  }, [word, len, deleting])

  return (
    <h2 className="whitespace-nowrap font-display text-[1.7rem] font-normal leading-tight xl:text-[2rem] tracking-[-0.02em] text-white">
      <span className="sr-only">Hey, I&apos;m {identity.name}</span>
      <span aria-hidden="true">
        Hey, I&apos;m {WORDS[word].slice(0, len)}
        <span className="caret ml-1 inline-block h-[0.95em] w-[2px] translate-y-[0.12em] bg-white" />
      </span>
    </h2>
  )
}

function CardBody() {
  return (
    <>
      <Image
        src="/images/akhil-portrait.jpg"
        alt={`Portrait of ${identity.name}`}
        fill
        priority
        sizes="(min-width: 1024px) 450px, 100vw"
        className="object-cover object-[60%_center] grayscale"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/10 to-black/85" />

      {/* Top row */}
      <div className="absolute inset-x-0 top-0 flex items-start justify-between p-5">
        <Logo size={44} className="text-[#141414]" />
        <div className="flex gap-2">
          {[
            { href: identity.socials.github, label: 'GitHub', Icon: GithubIcon },
            { href: identity.socials.linkedin, label: 'LinkedIn', Icon: LinkedinIcon },
          ].map(({ href, label, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/70 text-[#141414] shadow-[0_6px_16px_-6px_rgba(0,0,0,0.4)] backdrop-blur transition-transform duration-300 hover:-translate-y-0.5 hover:bg-white"
            >
              <Icon size={17} />
            </a>
          ))}
        </div>
      </div>

      {/* Bottom content */}
      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
        <Typewriter />
        <p className="mt-3 max-w-[38ch] text-[0.92rem] leading-relaxed text-white/60">
          Hi there! I&apos;m {identity.name}, a senior frontend engineer who turns ideas into fast,
          launched products people actually use.
        </p>
        <div className="mt-5 h-px bg-white/10" />
        <div className="mt-5 flex items-center gap-2.5">
          <a
            href={`mailto:${identity.email}`}
            className="group flex h-12 items-center rounded-full"
            aria-label="Let's talk: email me"
          >
            <span className="accent-pill flex h-12 w-12 items-center justify-center rounded-full transition-transform duration-500 group-hover:rotate-45">
              <ArrowUpRight size={18} aria-hidden="true" />
            </span>
            <span className="accent-pill ml-2 flex h-12 items-center whitespace-nowrap rounded-full px-5 text-[0.92rem] font-medium">
              Let&apos;s talk
            </span>
          </a>
          <a
            href={`mailto:${identity.email}?subject=Resume%20request`}
            className="ml-1 inline-flex items-center gap-2 whitespace-nowrap text-[0.92rem] text-white/75 transition-colors hover:text-white"
          >
            <FileText size={16} aria-hidden="true" />
            Request CV
          </a>
        </div>
      </div>
    </>
  )
}

function WorkOverlay({ index }: { index: number }) {
  const p = featuredProjects[index]
  return (
    <motion.div
      key={p.id}
      className="absolute inset-0 z-20 overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45, ease }}
    >
      {p.image && (
        <Image src={p.image} alt="" fill sizes="450px" className="scale-125 object-cover blur-2xl" />
      )}
      <div className="absolute inset-0 bg-[#0f0f0f]/85" />
      <div className="relative flex h-full flex-col p-6">
        <Logo size={44} className="text-white" />
        <motion.div
          className="mt-8"
          initial={{ y: 16, opacity: 0, filter: 'blur(6px)' }}
          animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
          transition={{ duration: 0.6, delay: 0.08, ease }}
        >
          <h3 className="font-display text-[2.1rem] font-normal leading-tight tracking-[-0.03em] text-white/80">
            {p.title}
          </h3>
          <p className="mt-3 text-[0.95rem] leading-relaxed text-white/55">{p.description}</p>
          <dl className="mt-8 space-y-6">
            <div>
              <dt className="text-sm text-white/50">Type</dt>
              <dd className="mt-1 font-mono text-lg text-white/75">{p.tag}</dd>
            </div>
            <div>
              <dt className="text-sm text-white/50">Role</dt>
              <dd className="mt-1 text-lg text-white/75">{p.role}</dd>
            </div>
          </dl>
          <div className="mt-7 flex flex-wrap gap-2">
            {p.stack.slice(0, 4).map((t) => (
              <span key={t} className="rounded-full bg-white/10 px-3.5 py-1.5 text-sm text-white/75 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
                {t}
              </span>
            ))}
          </div>
        </motion.div>
        <div className="mt-auto">
          <div className="h-px bg-white/10" />
          <p className="mt-5 text-right font-mono text-sm text-white/40">
            <span className="text-white/80">{String(index + 1).padStart(2, '0')}</span> /{' '}
            {String(featuredProjects.length).padStart(2, '0')}
          </p>
        </div>
      </div>
    </motion.div>
  )
}

/** Fixed portrait card on desktop; the opening hero block on smaller screens. */
export function ProfileCard() {
  const { index } = useWorkFocus()

  return (
    <motion.aside
      initial={{ opacity: 0, x: -24, filter: 'blur(10px)' }}
      animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
      transition={{ duration: 1, ease }}
      className="relative mx-4 mt-4 h-[86svh] min-h-[560px] sm:mx-6 lg:fixed lg:inset-y-5 lg:left-5 lg:z-30 lg:m-0 lg:h-auto lg:min-h-0 lg:w-[var(--card-w)]"
      aria-label="Profile"
    >
      <div className="glass h-full rounded-[30px] p-1.5">
        <div className="relative h-full overflow-hidden rounded-[25px] bg-[#1a1a1a]">
          <CardBody />
          <AnimatePresence>{index !== null && <WorkOverlay index={index} />}</AnimatePresence>
        </div>
      </div>

      {/* Availability tab notched into the left edge */}
      <div
        className={`absolute left-0 top-1/2 z-30 -translate-y-1/2 transition-all duration-500 ${
          index !== null ? 'pointer-events-none -translate-x-3 opacity-0' : ''
        }`}
      >
        <div className="flex flex-col items-center gap-2.5 rounded-r-[18px] bg-[var(--bg)] py-5 pl-1.5 pr-2.5 transition-colors duration-500">
          <span className="text-[0.82rem] font-medium text-ink-72 [writing-mode:vertical-rl] rotate-180">
            Available for Work
          </span>
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-accent" />
          </span>
        </div>
      </div>
    </motion.aside>
  )
}
