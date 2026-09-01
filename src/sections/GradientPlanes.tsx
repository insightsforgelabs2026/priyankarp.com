import { useId } from 'react'

/**
 * GradientPlanes — the studio's Stripe-style animated banner.
 * Layered diagonal gradient bands that slowly drift, drawn in code.
 * Brand rules kept: monochrome planes, ONE brand-blue band as emphasis,
 * never decoration. Static and fully visible under prefers-reduced-motion.
 */
export default function GradientPlanes({
  accent = true,
  intensity = 1,
  className = '',
}: {
  accent?: boolean
  intensity?: 1 | 0.6 // 1 = hero, 0.6 = page banners
  className?: string
}) {
  const uid = useId().replace(/:/g, '')
  const grid = `gp-grid-${uid}`
  const fade = `gp-fade-${uid}`
  const mask = `gp-mask-${uid}`
  const b1 = `gp-b1-${uid}`
  const b2 = `gp-b2-${uid}`
  const b3 = `gp-b3-${uid}`
  const b4 = `gp-b4-${uid}`
  const bA = `gp-bA-${uid}`

  return (
    <svg
      className={className}
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMaxYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <pattern id={grid} width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M32 0H0v32" fill="none" stroke="rgba(16,16,24,0.05)" strokeWidth="1" />
        </pattern>
        <radialGradient id={fade} cx="62%" cy="30%" r="82%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="48%" stopColor="#ffffff" />
          <stop offset="86%" stopColor="#000000" />
        </radialGradient>
        <mask id={mask}>
          <rect width="1440" height="900" fill={`url(#${fade})`} />
        </mask>

        <linearGradient id={b1} x1="0" y1="0" x2="1" y2="0.35">
          <stop offset="0%" stopColor="#f7f7f4" />
          <stop offset="100%" stopColor="#e9e9e5" />
        </linearGradient>
        <linearGradient id={b2} x1="0" y1="0" x2="1" y2="0.3">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#f1f1ed" />
        </linearGradient>
        <linearGradient id={b3} x1="0" y1="0" x2="1" y2="0.25">
          <stop offset="0%" stopColor="rgba(16,16,24,0.06)" />
          <stop offset="100%" stopColor="rgba(16,16,24,0.02)" />
        </linearGradient>
        <linearGradient id={b4} x1="0" y1="0" x2="1" y2="0.3">
          <stop offset="0%" stopColor="#f4f4f0" />
          <stop offset="100%" stopColor="#e6e6e2" />
        </linearGradient>
        <linearGradient id={bA} x1="0" y1="0" x2="1" y2="0.2">
          <stop offset="0%" stopColor="rgba(23,23,232,0.16)" />
          <stop offset="100%" stopColor="rgba(23,23,232,0.05)" />
        </linearGradient>
      </defs>

      <g mask={`url(#${mask})`} opacity={intensity}>
        <rect width="1440" height="900" fill={`url(#${grid})`} />

        {/* drifting diagonal bands — Stripe rhythm, studio palette */}
        <g transform="translate(620,-140) rotate(-24)">
          <rect className="gp-band gp-b1" x="0" y="0" width="1150" height="150" fill={`url(#${b1})`} />
          <rect className="gp-band gp-b2" x="80" y="150" width="1150" height="96" fill={`url(#${b3})`} />
          <rect className="gp-band gp-b3" x="-60" y="246" width="1150" height="190" fill={`url(#${b2})`} stroke="rgba(16,16,24,0.10)" />
          {accent && (
            <rect className="gp-band gp-bA" x="150" y="436" width="1150" height="64" fill={`url(#${bA})`} />
          )}
          <rect className="gp-band gp-b4" x="40" y="500" width="1150" height="170" fill={`url(#${b4})`} stroke="rgba(16,16,24,0.08)" />
          <rect className="gp-band gp-b5" x="200" y="670" width="1150" height="90" fill={`url(#${b3})`} />
        </g>

        {/* registration marks — the craft details */}
        <g stroke="rgba(16,16,24,0.38)" strokeWidth="1.2" fill="none">
          <path d="M1104 176v18M1095 185h18" />
          <path d="M1252 418v18M1243 427h18" />
        </g>
        <circle cx="1168" cy="300" r="3" fill="rgba(16,16,24,0.32)" />

        {accent && (
          <rect x="1194" y="296" width="11" height="11" fill="#1717E8" className="hidden md:block" />
        )}
      </g>
    </svg>
  )
}
