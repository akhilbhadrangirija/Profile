import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center pt-16">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent-ink">404</p>
      <h1 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-ink">
        This page doesn&apos;t exist.
      </h1>
      <p className="mt-4 max-w-md text-ink-soft">
        The page you&apos;re looking for was moved or never existed.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-surface transition-opacity hover:opacity-85"
      >
        <ArrowLeft size={16} aria-hidden="true" />
        Back home
      </Link>
    </div>
  )
}
