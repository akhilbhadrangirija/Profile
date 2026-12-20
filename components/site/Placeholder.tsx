import { ImageIcon } from 'lucide-react'

const grain =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .35 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")"

const tones = {
  slate: 'radial-gradient(120% 90% at 30% 20%, #3a3a3a 0%, #222 45%, #141414 100%)',
  sage: 'radial-gradient(120% 90% at 70% 20%, #4b5444 0%, #2b3128 50%, #171a15 100%)',
  clay: 'radial-gradient(120% 90% at 30% 80%, #5a4639 0%, #33281f 50%, #1a1410 100%)',
  ink: 'radial-gradient(120% 90% at 50% 0%, #2f3542 0%, #1c2029 50%, #111317 100%)',
}

export type PlaceholderTone = keyof typeof tones

/** Intentional-looking stand-in for photography that hasn't been shot yet. */
export function Placeholder({
  label,
  tone = 'slate',
  className = '',
  showIcon = true,
}: {
  label?: string
  tone?: PlaceholderTone
  className?: string
  showIcon?: boolean
}) {
  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ backgroundImage: tones[tone] }}
      role="img"
      aria-label={label ? `${label} (placeholder image)` : 'Placeholder image'}
    >
      <div className="absolute inset-0 opacity-30 mix-blend-overlay" style={{ backgroundImage: grain }} />
      {showIcon && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-white/35">
          <ImageIcon size={22} strokeWidth={1.5} aria-hidden="true" />
          {label && <span className="text-[0.7rem] font-medium uppercase tracking-[0.12em]">{label}</span>}
        </div>
      )}
    </div>
  )
}

/** Head-and-shoulders silhouette used in the profile card until a portrait is added. */
export function PortraitPlaceholder({ className = '' }: { className?: string }) {
  return (
    <div
      className={`overflow-hidden ${className || 'relative'}`}
      style={{ backgroundImage: 'linear-gradient(180deg, #cfcfcf 0%, #a9a9a9 38%, #5d5d5d 70%, #2a2a2a 100%)' }}
      role="img"
      aria-label="Portrait (placeholder image)"
    >
      <svg viewBox="0 0 400 600" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id="sil" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#3b3b3b" />
            <stop offset="1" stopColor="#151515" />
          </linearGradient>
        </defs>
        <g style={{ filter: 'blur(3px)' }}>
          <ellipse cx="200" cy="290" rx="48" ry="60" fill="url(#sil)" />
          <path d="M178 335 L 176 380 L 224 380 L 222 335 Z" fill="url(#sil)" />
          <path d="M40 600 C 48 470, 100 400, 200 386 C 300 400, 352 470, 360 600 Z" fill="url(#sil)" />
        </g>
      </svg>
      <div className="absolute inset-0 opacity-40 mix-blend-overlay" style={{ backgroundImage: grain }} />
    </div>
  )
}
