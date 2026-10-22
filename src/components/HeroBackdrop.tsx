/**
 * Homepage hero backdrop — a great planet arc rising over the horizon,
 * cobalt atmosphere glow, sparse star field, fine orbital rings.
 * Pure SVG/CSS drawn for this site, in the studio palette. Reduced-motion safe.
 */
export default function HeroBackdrop() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#07071a]" aria-hidden>
      {/* star field */}
      <svg className="absolute inset-0 h-full w-full opacity-70">
        {[
          [60, 320], [180, 460], [90, 700], [320, 260], [420, 620], [1240, 240],
          [1380, 420], [1310, 660], [1180, 800], [760, 180], [980, 140],
          [240, 860], [560, 880], [1440, 560], [60, 900], [860, 760],
        ].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={i % 4 === 0 ? 2 : 1.2} fill="rgba(244,244,251,0.55)" opacity={0.3 + (i % 5) * 0.12} />
        ))}
      </svg>

      {/* orbital rings around the arc */}
      <svg
        className="absolute left-1/2 top-[46%] w-[1900px] max-w-none -translate-x-1/2"
        viewBox="0 0 1900 1000"
        fill="none"
      >
        <ellipse cx="950" cy="520" rx="860" ry="180" stroke="rgba(139,139,255,0.14)" strokeWidth="1" transform="rotate(-8 950 520)" />
        <ellipse cx="950" cy="520" rx="960" ry="220" stroke="rgba(139,139,255,0.09)" strokeWidth="1" transform="rotate(-8 950 520)" />
        <ellipse cx="950" cy="520" rx="1060" ry="260" stroke="rgba(139,139,255,0.06)" strokeWidth="1" transform="rotate(-8 950 520)" />
      </svg>

      {/* the planet arc */}
      <svg
        className="absolute left-1/2 top-[42%] w-[1900px] max-w-none -translate-x-1/2"
        viewBox="0 0 1900 1000"
        fill="none"
      >
        <defs>
          <radialGradient id="planetBody" cx="0.5" cy="0" r="1">
            <stop offset="0" stopColor="#101024" />
            <stop offset="0.5" stopColor="#0a0a20" />
            <stop offset="1" stopColor="#07071a" />
          </radialGradient>
          <linearGradient id="atmoRim" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="rgba(23,23,232,0)" />
            <stop offset="0.3" stopColor="rgba(139,139,255,0.55)" />
            <stop offset="0.55" stopColor="rgba(234,228,255,0.9)" />
            <stop offset="0.75" stopColor="rgba(139,139,255,0.5)" />
            <stop offset="1" stopColor="rgba(23,23,232,0)" />
          </linearGradient>
        </defs>
        {/* body */}
        <circle cx="950" cy="1150" r="760" fill="url(#planetBody)" />
        {/* atmosphere rim — the thin bright horizon line */}
        <circle cx="950" cy="1150" r="760" fill="none" stroke="url(#atmoRim)" strokeWidth="2.5" />
        <circle cx="950" cy="1150" r="763" fill="none" stroke="rgba(139,139,255,0.25)" strokeWidth="10" opacity="0.5" />
      </svg>

      {/* cobalt atmosphere bloom above the horizon */}
      <div
        className="absolute left-1/2 top-[34%] h-[420px] w-[1300px] max-w-none -translate-x-1/2 rounded-[50%] opacity-40"
        style={{ background: 'radial-gradient(closest-side, rgba(23,23,232,0.6), rgba(23,23,232,0.12) 55%, transparent)' }}
      />
      {/* soft lavender wash behind the headline */}
      <div
        className="absolute -left-40 -top-40 h-[560px] w-[560px] rounded-full opacity-25"
        style={{ background: 'radial-gradient(closest-side, rgba(23,23,232,0.5), transparent)' }}
      />
    </div>
  )
}
