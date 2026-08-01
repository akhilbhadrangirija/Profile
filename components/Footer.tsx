import Link from 'next/link'
import { Mail } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '@/components/BrandIcons'
import { identity } from '@/lib/data'

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Blog', href: '/blogs' },
  { label: 'Contact', href: '#contact' },
]

export function Footer() {
  return (
    <footer className="border-t border-line bg-surface-soft">
      <div className="container-page py-12">
        <div className="flex flex-col items-center gap-8 md:flex-row md:items-start md:justify-between">
          <div className="text-center md:text-left">
            <Link
              href="#top"
              className="inline-flex items-baseline gap-1 text-lg font-semibold tracking-tight text-ink"
            >
              <span>Akhil</span>
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              <span className="text-ink-soft">BG</span>
            </Link>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-ink-soft">
              Frontend Engineer &amp; Product Builder. Building fast, beautiful web
              experiences.
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-ink-soft transition-colors hover:text-ink"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={identity.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="rounded-full border border-line bg-surface p-2.5 text-ink-soft transition-colors hover:text-ink"
            >
              <GithubIcon aria-hidden="true" />
            </a>
            <a
              href={identity.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="rounded-full border border-line bg-surface p-2.5 text-ink-soft transition-colors hover:text-ink"
            >
              <LinkedinIcon aria-hidden="true" />
            </a>
            <a
              href={`mailto:${identity.email}`}
              aria-label="Email"
              className="rounded-full border border-line bg-surface p-2.5 text-ink-soft transition-colors hover:text-ink"
            >
              <Mail size={18} aria-hidden="true" />
            </a>
          </div>
        </div>

        <p className="mt-10 border-t border-line pt-6 text-center text-xs text-ink-soft">
          © {new Date().getFullYear()} {identity.fullName}. Built with Next.js, Tailwind
          CSS &amp; Framer Motion.
        </p>
      </div>
    </footer>
  )
}
