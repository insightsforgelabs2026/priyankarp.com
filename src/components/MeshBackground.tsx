/**
 * Dark case-study masthead background — a data-precise canvas for
 * client-product stories: deep-forest-green ground with a fine, regular
 * on-dark-green dot field anchored to the right half, plus one quiet
 * hairline crosshair row of registration marks along the left margin.
 * No glows, no gradients, no motion. Pure static SVG.
 */
export default function MeshBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {/* base */}
      <div className="absolute inset-0 bg-[var(--bg-dark)]" />

      {/* fine dot grid, right half only — the text column stays clear */}
      <svg
        className="absolute right-0 top-0 hidden h-full w-[46%] opacity-[0.12] sm:block"
        viewBox="0 0 480 460"
        preserveAspectRatio="xMaxYMid slice"
      >
        <defs>
          <pattern id="mesh-dots" width="24" height="24" patternUnits="userSpaceOnUse">
            <circle cx="12" cy="12" r="1" fill="#5fcfa3" />
          </pattern>
        </defs>
        <rect width="480" height="460" fill="url(#mesh-dots)" />
      </svg>

      {/* hairline registration ticks down the left margin, like a data axis */}
      <svg className="absolute left-0 top-0 h-full w-10 opacity-[0.15]" viewBox="0 0 40 460" preserveAspectRatio="none">
        <g stroke="#5fcfa3" strokeWidth="0.8">
          {Array.from({ length: 12 }, (_, i) => (
            <line key={i} x1="0" y1={24 + i * 38} x2={i % 3 === 0 ? 14 : 7} y2={24 + i * 38} />
          ))}
        </g>
      </svg>
    </div>
  )
}
