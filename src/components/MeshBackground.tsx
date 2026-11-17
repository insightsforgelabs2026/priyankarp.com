/**
 * Shared banner background — a quiet, art-directed dark canvas for internal
 * page heroes: deep-navy ground with one fine technical grid at very low
 * opacity. No glows, no animated mesh lines — the page title and content
 * carry the banner. Pure CSS, identical system on every page.
 */
export default function MeshBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden>
      {/* base */}
      <div className="absolute inset-0 bg-[#081c15]" />
      {/* fine technical grid, very quiet */}
      <svg className="absolute inset-0 h-full w-full opacity-[0.10]">
        <defs>
          <pattern id="fg" width="48" height="48" patternUnits="userSpaceOnUse">
            <path d="M48 0H0v48" fill="none" stroke="rgba(128,144,255,0.12)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#fg)" />
      </svg>
      {/* depth: fade to page ground at bottom */}
      <div
        className="absolute inset-x-0 bottom-0 h-40"
        style={{ background: 'linear-gradient(to bottom, transparent, rgba(7,7,26,0.9))' }}
      />
    </div>
  )
}
