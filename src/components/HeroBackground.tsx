/**
 * Homepage hero background — a quiet, art-directed dark canvas.
 * One fine green-tinted technical grid at very low opacity over the
 * deep-forest-green ground. No gradients, no particles, no glow.
 * Pure CSS, identical under reduced-motion.
 */
export default function HeroBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {/* base */}
      <div className="absolute inset-0 bg-[var(--bg-dark)]" />
      {/* fine technical grid, very quiet */}
      <svg className="absolute inset-0 h-full w-full opacity-[0.10]">
        <defs>
          <pattern id="hero-fg" width="48" height="48" patternUnits="userSpaceOnUse">
            <path d="M48 0H0v48" fill="none" stroke="rgba(95,207,163,0.35)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hero-fg)" />
      </svg>
    </div>
  )
}
