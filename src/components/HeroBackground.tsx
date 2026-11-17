/**
 * Homepage hero background — a quiet, art-directed dark canvas.
 * One fine technical grid at very low opacity over the deep-navy ground.
 * No drifting particles, no light sweep, no ambient glow — the typography
 * and the work carry the page. Pure CSS, disabled under reduced-motion.
 */
export default function HeroBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {/* base */}
      <div className="absolute inset-0 bg-[#081c15]" />
      {/* fine technical grid, very quiet */}
      <svg className="absolute inset-0 h-full w-full opacity-[0.10]">
        <defs>
          <pattern id="hero-fg" width="48" height="48" patternUnits="userSpaceOnUse">
            <path d="M48 0H0v48" fill="none" stroke="rgba(128,144,255,0.12)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hero-fg)" />
      </svg>
      {/* depth: fade to page ground at bottom */}
      <div
        className="absolute inset-x-0 bottom-0 h-40"
        style={{ background: 'linear-gradient(to bottom, transparent, rgba(7,7,26,0.9))' }}
      />
    </div>
  )
}
