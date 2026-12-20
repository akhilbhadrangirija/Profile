/** Personal mark: an open chevron "A" with a spark, drawn in strokes. */
export function Logo({ size = 40, className = '' }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path d="M8 40 L24 8 L40 40" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M15 28 C 20 24, 28 32, 33 28" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" />
      <circle cx="38" cy="10" r="3.4" fill="var(--accent)" />
    </svg>
  )
}
