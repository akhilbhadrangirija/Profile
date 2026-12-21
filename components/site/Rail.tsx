'use client'

import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { useEffect, useState } from 'react'
import {
  ArrowUp,
  Boxes,
  BriefcaseBusiness,
  ChartNoAxesColumn,
  House,
  Layers,
  Moon,
  PenLine,
  Send,
  Settings,
  Sparkles,
  Sun,
  UserRound,
} from 'lucide-react'
import { ACCENTS, useTheme } from '@/components/ThemeProvider'

export const NAV = [
  { id: 'home', label: 'Home', Icon: House },
  { id: 'about', label: 'About', Icon: UserRound },
  { id: 'experience', label: 'Experience', Icon: BriefcaseBusiness },
  { id: 'work', label: 'Work', Icon: Sparkles },
  { id: 'services', label: 'Services', Icon: Layers },
  { id: 'tech', label: 'Tech', Icon: Boxes },
  { id: 'impact', label: 'Impact', Icon: ChartNoAxesColumn },
  { id: 'writing', label: 'Writing', Icon: PenLine },
  { id: 'contact', label: 'Contact', Icon: Send },
]

function useActiveSection() {
  const [active, setActive] = useState('home')
  useEffect(() => {
    const els = NAV.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[]
    if (!els.length) return
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
  return active
}

function Clock() {
  const [now, setNow] = useState<Date | null>(null)
  useEffect(() => {
    setNow(new Date())
    const id = setInterval(() => setNow(new Date()), 15000)
    return () => clearInterval(id)
  }, [])
  if (!now) return <div className="h-11" />
  return (
    <div className="text-right font-mono text-[0.8rem] leading-6 text-ink-56">
      <p>{now.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</p>
      <p>{now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}</p>
    </div>
  )
}

const iconBtn =
  'glass glass-blur flex h-10 w-10 items-center justify-center rounded-full text-ink-40 transition-colors hover:text-ink'

export function AccentPicker() {
  const { accent, setAccent } = useTheme()
  const [open, setOpen] = useState(false)
  return (
    <div className="relative">
      <button type="button" className={iconBtn} aria-label="Change accent color" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
        <Settings size={17} className={open ? 'rotate-90 transition-transform' : 'transition-transform'} aria-hidden="true" />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, x: 8, filter: 'blur(6px)' }}
            animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, x: 8, filter: 'blur(6px)' }}
            className="glass glass-blur absolute right-12 top-0 flex gap-2 rounded-full p-1.5"
          >
            {ACCENTS.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setAccent(c)}
                aria-label={`Accent ${c}`}
                className={`h-7 w-7 rounded-full transition-transform hover:scale-110 ${accent === c ? 'ring-2 ring-ink/60 ring-offset-2 ring-offset-[var(--bg)]' : ''}`}
                style={{ background: c }}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function ThemeButton() {
  const { light, toggle } = useTheme()
  return (
    <button type="button" onClick={toggle} className={iconBtn} aria-label={light ? 'Switch to dark mode' : 'Switch to light mode'}>
      {light ? <Moon size={17} aria-hidden="true" /> : <Sun size={17} aria-hidden="true" />}
    </button>
  )
}

/** Right-hand icon rail with tooltips and an active-section marker (desktop). */
export function Rail() {
  const active = useActiveSection()
  return (
    <motion.div
      initial={{ opacity: 0, x: 16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-y-5 right-5 z-40 hidden flex-col items-end lg:flex"
    >
      <Clock />
      <div className="mt-4">
        <AccentPicker />
      </div>
      <div className="my-auto flex flex-col items-center gap-3">
        <ThemeButton />
        <nav aria-label="Sections" className="glass glass-blur flex flex-col gap-0.5 rounded-full p-1">
          {NAV.map(({ id, label, Icon }) => (
            <a
              key={id}
              href={`/#${id}`}
              aria-label={label}
              aria-current={active === id ? 'true' : undefined}
              className={`group relative flex h-8 w-8 items-center justify-center rounded-full transition-colors ${
                active === id ? 'text-accent-text' : 'text-ink-40 hover:text-ink'
              }`}
            >
              <Icon size={16} aria-hidden="true" />
              <span className="glass glass-blur pointer-events-none absolute right-11 whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium text-ink opacity-0 transition-all duration-300 group-hover:right-12 group-hover:opacity-100">
                {label}
              </span>
            </a>
          ))}
        </nav>
        <a href="#top" className={iconBtn} aria-label="Back to top">
          <ArrowUp size={17} aria-hidden="true" />
        </a>
      </div>
    </motion.div>
  )
}

/** Floating bottom nav for phones and tablets. */
export function MobileNav() {
  const active = useActiveSection()
  return (
    <div className="fixed inset-x-0 bottom-4 z-40 flex justify-center px-4 lg:hidden">
      <nav aria-label="Sections" className="glass glass-blur no-scrollbar flex max-w-full items-center gap-0.5 overflow-x-auto rounded-full bg-[var(--bg)]/60 p-1.5">
        {NAV.map(({ id, label, Icon }) => (
          <a
            key={id}
            href={`/#${id}`}
            aria-label={label}
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors ${
              active === id ? 'bg-accent text-on-accent' : 'text-ink-56'
            }`}
          >
            <Icon size={17} aria-hidden="true" />
          </a>
        ))}
        <span className="mx-1 h-6 w-px shrink-0 bg-line" />
        <ThemeButton />
      </nav>
    </div>
  )
}

/** Thin accent bar on the right edge tracking page progress. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 })
  return (
    <motion.div
      className="fixed right-0 top-0 z-50 hidden h-full w-[3px] origin-top bg-accent lg:block"
      style={{ scaleY }}
      aria-hidden="true"
    />
  )
}
