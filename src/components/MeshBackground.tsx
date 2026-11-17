/**
 * Shared banner background — a quiet, art-directed dark canvas for internal
 * page heroes: deep-forest-green ground with one fine green-tinted technical
 * grid at very low opacity. No glows, no gradients, no animated mesh lines.
 * Pure CSS, identical system on every page.
 */
export default function MeshBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden>
      {/* base */}
      <div className="absolute inset-0 bg-[var(--bg-dark)]" />
      {/* fine technical grid, very quiet */}
      <svg className="absolute inset-0 h-full w-full opacity-[0.10]">
        <defs>
          <pattern id="fg" width="48" height="48" patternUnits="userSpaceOnUse">
            <path d="M48 0H0v48" fill="none" stroke="rgba(95,207,163,0.35)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#fg)" />
      </svg>
    </div>
  )
}
