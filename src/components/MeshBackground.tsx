/**
 * Shared banner background — dark technical mesh: fine grid, fluid diagonal
 * surface lines, cobalt + warm amber light, layered depth.
 * Pure SVG/CSS, drawn for this site. No generated artwork.
 */
export default function MeshBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden>
      {/* base */}
      <div className="absolute inset-0 bg-[#07071a]" />
      {/* fine grid */}
      <svg className="absolute inset-0 h-full w-full opacity-[0.35]">
        <defs>
          <pattern id="fg" width="48" height="48" patternUnits="userSpaceOnUse">
            <path d="M48 0H0v48" fill="none" stroke="rgba(139,139,255,0.10)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#fg)" />
      </svg>
      {/* fluid surface lines */}
      <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none" viewBox="0 0 1440 800">
        <defs>
          <linearGradient id="meshline" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="rgba(23,23,232,0)" />
            <stop offset="0.45" stopColor="rgba(139,139,255,0.28)" />
            <stop offset="0.75" stopColor="rgba(255,158,44,0.14)" />
            <stop offset="1" stopColor="rgba(23,23,232,0)" />
          </linearGradient>
        </defs>
        {[
          'M0 620 C 320 540, 620 660, 900 560 S 1320 480, 1440 540',
          'M0 680 C 340 590, 660 720, 940 620 S 1330 540, 1440 600',
          'M0 560 C 300 480, 580 600, 860 500 S 1310 420, 1440 480',
          'M0 740 C 360 640, 700 780, 980 680 S 1340 600, 1440 660',
          'M0 500 C 280 420, 540 540, 820 440 S 1290 360, 1440 420',
        ].map((d, i) => (
          <path key={i} d={d} fill="none" stroke="url(#meshline)" strokeWidth="1.2" opacity={0.9 - i * 0.12} />
        ))}
      </svg>
      {/* light: cobalt upper-left, warm amber lower-right */}
      <div
        className="absolute -left-40 -top-40 h-[560px] w-[560px] rounded-full opacity-30"
        style={{ background: 'radial-gradient(closest-side, rgba(23,23,232,0.55), transparent)' }}
      />
      <div
        className="absolute -bottom-48 -right-32 h-[520px] w-[520px] rounded-full opacity-25"
        style={{ background: 'radial-gradient(closest-side, rgba(255,158,44,0.5), transparent)' }}
      />
      {/* depth: fade to page ground at bottom */}
      <div
        className="absolute inset-x-0 bottom-0 h-40"
        style={{ background: 'linear-gradient(to bottom, transparent, rgba(7,7,26,0.9))' }}
      />
    </div>
  )
}
