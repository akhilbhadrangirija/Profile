'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion } from 'framer-motion'
import { Logo } from '@/components/site/Logo'
import { AccentPicker, ThemeButton } from '@/components/site/Rail'
import { identity } from '@/lib/data'

const LINKS = [
  { href: '/', label: 'Home' },
  { href: '/#work', label: 'Work' },
  { href: '/blogs', label: 'Blog' },
  { href: '/#contact', label: 'Contact' },
]

/** Top bar for every page except home: logo, a few links, theme controls. */
export function PageHeader() {
  const pathname = usePathname()
  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 z-40 mx-auto flex w-full max-w-[1120px] items-center justify-between gap-2 px-4 pb-6 pt-4 sm:px-6 before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:bg-gradient-to-b before:from-[var(--bg)] before:from-40% before:to-transparent"
    >
      <Link
        href="/"
        className="glass glass-blur flex items-center gap-2.5 rounded-full py-1.5 pl-1.5 pr-4 text-ink"
        aria-label={`${identity.name}, home`}
      >
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-[var(--bg)]">
          <Logo size={22} />
        </span>
        <span className="hidden font-display text-[1rem] font-medium tracking-[-0.02em] sm:inline">{identity.name}</span>
      </Link>

      <nav aria-label="Main" className="glass glass-blur flex items-center gap-0.5 rounded-full p-1">
        {LINKS.map(({ href, label }) => {
          const active = href === '/blogs' ? pathname.startsWith('/blogs') : false
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? 'page' : undefined}
              className={`rounded-full px-2.5 py-1.5 text-[0.8rem] font-medium transition-colors sm:px-4 sm:text-sm ${
                active ? 'bg-accent text-on-accent' : 'text-ink-56 hover:text-ink'
              }`}
            >
              {label}
            </Link>
          )
        })}
      </nav>

      <div className="flex items-center gap-2">
        <div className="hidden sm:block">
          <AccentPicker />
        </div>
        <ThemeButton />
      </div>
    </motion.header>
  )
}
