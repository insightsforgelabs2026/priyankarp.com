/**
 * Homepage hero background — a quiet, art-directed dark canvas.
 * Deep-forest-green ground, a fine on-dark-green dot field anchored to the
 * right that fades out toward the text column, plus one oversized hairline
 * circle anchored bottom-right. No gradients, no glow, no motion — pure
 * static SVG, identical under prefers-reduced-motion.
 */
export default function HeroBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {/* base */}
      <div className="absolute inset-0 bg-[var(--bg-dark)]" />

      {/* fine dot field, right-anchored, fading toward the text side */}
      <svg
        className="absolute right-0 top-0 h-full w-[62%] opacity-[0.12]"
        viewBox="0 0 620 460"
        preserveAspectRatio="xMaxYMid slice"
      >
        <defs>
          <pattern id="hero-dots" width="26" height="26" patternUnits="userSpaceOnUse">
            <circle cx="13" cy="13" r="1.1" fill="#5fcfa3" />
          </pattern>
          {/* opacity-only fade mask (no colour gradient) */}
          <linearGradient id="hero-fade" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#fff" stopOpacity="0" />
            <stop offset="0.55" stopColor="#fff" stopOpacity="0.55" />
            <stop offset="1" stopColor="#fff" stopOpacity="1" />
          </linearGradient>
          <mask id="hero-fade-mask">
            <rect width="620" height="460" fill="url(#hero-fade)" />
          </mask>
        </defs>
        <rect width="620" height="460" fill="url(#hero-dots)" mask="url(#hero-fade-mask)" />
      </svg>

      {/* one oversized hairline circle, cropped by the bottom-right corner */}
      <svg
        className="absolute -bottom-40 -right-24 h-[460px] w-[460px] opacity-[0.14] md:-bottom-48 md:-right-28 md:h-[560px] md:w-[560px]"
        viewBox="0 0 560 560"
      >
        <g fill="none" stroke="#5fcfa3">
          <circle cx="280" cy="280" r="230" strokeWidth="1" />
          <circle cx="280" cy="280" r="160" strokeWidth="0.7" />
          <path d="M50 280 A 230 230 0 0 1 280 50" strokeWidth="1.2" />
        </g>
      </svg>
    </div>
  )
}
