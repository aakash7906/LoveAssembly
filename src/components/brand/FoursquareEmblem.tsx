import { cn } from '@/lib/utils'

interface FoursquareEmblemProps {
  className?: string
  size?: number
}

/** Official Foursquare Love Assembly 4-quadrant emblem driven by centralized CSS tokens. */
export function FoursquareEmblem({ className, size = 44 }: FoursquareEmblemProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      aria-label="Foursquare Love Assembly Emblem"
      className={cn('shrink-0', className)}
    >
      {/* Top-Left: Red Cross (Savior) */}
      <rect
        x="4"
        y="4"
        width="42"
        height="42"
        fill="var(--card)"
        stroke="var(--brand-red)"
        strokeWidth="4"
      />
      <rect x="9" y="9" width="32" height="32" fill="var(--brand-red)" />
      <path d="M22 12 H28 V21 H37 V27 H28 V39 H22 V27 H13 V21 H22 Z" fill="var(--primary-foreground)" />

      {/* Top-Right: Blue Cup (Healer / Baptizer) */}
      <rect
        x="54"
        y="4"
        width="42"
        height="42"
        fill="var(--card)"
        stroke="var(--brand-blue)"
        strokeWidth="4"
      />
      <rect x="59" y="9" width="32" height="32" fill="var(--brand-blue)" />
      <path
        d="M64 13 H86 C86 24 80 28 77 29 V35 H83 V39 H67 V35 H73 V29 C70 28 64 24 64 13 Z"
        fill="var(--primary-foreground)"
      />

      {/* Bottom-Left: Gold Dove (Holy Spirit) */}
      <rect
        x="4"
        y="54"
        width="42"
        height="42"
        fill="var(--card)"
        stroke="var(--brand-gold)"
        strokeWidth="4"
      />
      <rect x="9" y="59" width="32" height="32" fill="var(--brand-gold)" />
      <path
        d="M14 82 C17 75 21 73 21 66 C24 70 27 71 31 63 L35 65 C34 73 30 81 14 82 Z"
        fill="var(--primary-foreground)"
      />

      {/* Bottom-Right: Navy Crown (Soon-Coming King) */}
      <rect
        x="54"
        y="54"
        width="42"
        height="42"
        fill="var(--card)"
        stroke="var(--brand-navy)"
        strokeWidth="4"
      />
      <rect x="59" y="59" width="32" height="32" fill="var(--brand-navy)" />
      <path
        d="M63 83 L65 68 L71 75 L75 64 L79 75 L85 68 L87 83 Z"
        fill="var(--primary-foreground)"
      />
    </svg>
  )
}

/** Signature 4-color Foursquare top accent bar. */
export function FoursquareBar() {
  return (
    <div className="grid h-1.5 w-full grid-cols-4" aria-hidden="true">
      <div className="bg-brand-red" />
      <div className="bg-brand-blue" />
      <div className="bg-brand-gold" />
      <div className="bg-brand-navy" />
    </div>
  )
}
