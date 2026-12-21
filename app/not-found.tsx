import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center pt-16 text-center">
      <p className="text-stroke font-display text-[7rem] font-normal leading-none tracking-[-0.05em] sm:text-[10rem]">404</p>
      <h1 className="mt-6 font-display text-[2.6rem] font-normal tracking-[-0.03em] text-ink">
        This page doesn&apos;t exist.
      </h1>
      <p className="mt-4 max-w-md text-ink-56">
        The page you&apos;re looking for was moved or never existed.
      </p>
      <Link
        href="/"
        className="accent-pill mt-8 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium"
      >
        <ArrowLeft size={16} aria-hidden="true" />
        Back home
      </Link>
    </div>
  )
}
