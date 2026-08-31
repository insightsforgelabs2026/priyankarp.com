import { useId } from 'react'

/**
 * Brand-safe geometric banner — code-drawn, monochrome planes on a hairline
 * grid (the studio's answer to the classic diagonal-gradient hero, adapted to
 * a strict monochrome + single-accent system). The accent option adds one
 * thin brand-blue edge and one node as emphasis only.
 */
export default function Planes({
  accent = false,
  className = '',
}: {
  accent?: boolean
  className?: string
}) {
  const uid = useId().replace(/:/g, '')
  const grid = `pg-${uid}`
  const fade = `pf-${uid}`
  const mask = `pm-${uid}`

  return (
    <svg
      className={className}
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMaxYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <pattern id={grid} width="28" height="28" patternUnits="userSpaceOnUse">
          <path
            d="M28 0H0v28"
            fill="none"
            stroke="rgba(16,16,24,0.055)"
            strokeWidth="1"
          />
        </pattern>
        <radialGradient id={fade} cx="58%" cy="36%" r="78%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="52%" stopColor="#ffffff" />
          <stop offset="88%" stopColor="#000000" />
        </radialGradient>
        <mask id={mask}>
          <rect width="1440" height="900" fill={`url(#${fade})`} />
        </mask>
      </defs>

      <g mask={`url(#${mask})`}>
        <rect width="1440" height="900" fill={`url(#${grid})`} />

        {/* diagonal planes, anchored right — Stripe rhythm, studio palette */}
        <g transform="translate(700,-90) rotate(-24)">
          <rect x="0" y="0" width="980" height="132" fill="#f5f5f1" stroke="rgba(16,16,24,0.10)" />
          <rect x="70" y="132" width="980" height="88" fill="rgba(16,16,24,0.05)" />
          <rect x="-50" y="220" width="980" height="168" fill="#ffffff" stroke="rgba(16,16,24,0.12)" />
          <rect x="130" y="388" width="980" height="72" fill="rgba(16,16,24,0.08)" />
          <rect x="24" y="460" width="980" height="152" fill="#f5f5f1" stroke="rgba(16,16,24,0.10)" />
          <rect x="180" y="612" width="980" height="80" fill="rgba(16,16,24,0.045)" />
        </g>

        {/* registration marks — the craft details */}
        <g stroke="rgba(16,16,24,0.4)" strokeWidth="1.2" fill="none">
          <path d="M1104 176v18M1095 185h18" />
          <path d="M1252 418v18M1243 427h18" />
          <path d="M972 540v18M963 549h18" />
        </g>
        <circle cx="1168" cy="300" r="3" fill="rgba(16,16,24,0.35)" />
        <circle cx="1042" cy="470" r="3" fill="rgba(16,16,24,0.35)" />

        {accent && (
          <rect x="1194" y="296" width="11" height="11" fill="#1717E8" className="hidden md:block" />
        )}
      </g>
    </svg>
  )
}
