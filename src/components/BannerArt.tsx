/**
 * BannerArt — generative pattern fields for page mastheads.
 *
 * Each variant is ONE distinct code-drawn algorithm rendered as inline SVG:
 * dot grids, diagonal stripe fields, contour lines, horizontal line fields
 * with varying weight, square grids and geometric scatter. Brand-tinted
 * hairline strokes at low opacity, anchored to a side or corner of the
 * masthead by the caller (never full-bleed wallpaper behind text).
 *
 * Pure static SVG — identical under prefers-reduced-motion. No gradients,
 * no glows, no animation, no external imagery. pointer-events-none and
 * aria-hidden always.
 */
export type BannerArtVariant = 'dots' | 'stripes' | 'contour' | 'lines' | 'grid' | 'scatter'
export type BannerArtTone = 'onLight' | 'onDark'

const STROKE: Record<BannerArtTone, string> = {
  onLight: '#0b6e4f',
  onDark: '#5fcfa3',
}

/** Deterministic pseudo-random so scatter fields render identically in SSR and client. */
function prand(seed: number) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

function Dots({ stroke }: { stroke: string }) {
  const cells: number[] = []
  const gap = 26
  for (let x = 0; x <= 20; x++) for (let y = 0; y <= 14; y++) cells.push(x * 100 + y)
  return (
    <g fill={stroke}>
      {cells.map((k) => (
        <circle key={k} cx={(k % 100) * gap + gap / 2} cy={Math.floor(k / 100) * gap + gap / 2} r="1.1" />
      ))}
    </g>
  )
}

function Stripes({ stroke }: { stroke: string }) {
  const lines: number[] = []
  for (let i = 0; i < 42; i++) lines.push(i)
  return (
    <g stroke={stroke} strokeWidth="1">
      {lines.map((i) => (
        <line key={i} x1={i * 20 - 400} y1="0" x2={i * 20} y2="400" />
      ))}
    </g>
  )
}

function Contour({ stroke }: { stroke: string }) {
  // Concentric topographic rings, hand-authored cubic curves.
  const rings = [
    'M60 60 C 90 20, 170 25, 200 70 C 230 115, 200 170, 150 185 C 100 200, 45 175, 40 125 C 36 90, 40 80, 60 60 Z',
    'M75 75 C 100 45, 155 48, 180 82 C 205 116, 182 158, 145 170 C 106 182, 62 162, 58 124 C 55 99, 60 90, 75 75 Z',
    'M92 90 C 112 68, 150 70, 168 94 C 186 118, 168 148, 140 157 C 112 166, 80 151, 77 122 C 75 104, 80 100, 92 90 Z',
    'M108 102 C 122 88, 146 90, 158 106 C 170 122, 157 142, 138 148 C 119 154, 96 143, 94 123 C 93 111, 98 110, 108 102 Z',
    'M122 112 C 130 104, 143 105, 150 114 C 157 123, 149 135, 138 139 C 127 143, 113 136, 112 125 C 111 118, 116 116, 122 112 Z',
  ]
  return (
    <g fill="none" stroke={stroke} strokeWidth="0.8">
      {rings.map((d, i) => (
        <path key={i} d={d} />
      ))}
      {/* a second, partially cropped cluster so the field reads as terrain, not a logo */}
      <g transform="translate(190 -60) scale(1.35)">
        {rings.slice(0, 3).map((d, i) => (
          <path key={i} d={d} />
        ))}
      </g>
    </g>
  )
}

function Lines({ stroke }: { stroke: string }) {
  // Horizontal line field with varying weight and spacing.
  const rows: { y: number; w: number }[] = []
  let y = 8
  let i = 0
  while (y < 380) {
    const w = i % 5 === 2 ? 1.6 : i % 3 === 0 ? 0.5 : 0.9
    rows.push({ y, w })
    y += i % 4 === 1 ? 20 : 12
    i++
  }
  return (
    <g stroke={stroke}>
      {rows.map((r, k) => (
        <line key={k} x1="0" y1={r.y} x2="460" y2={r.y} strokeWidth={r.w} />
      ))}
    </g>
  )
}

function Grid({ stroke }: { stroke: string }) {
  return (
    <g stroke={stroke} strokeWidth="0.8">
      <defs>
        <pattern id="ba-grid" width="44" height="44" patternUnits="userSpaceOnUse">
          <path d="M44 0H0v44" fill="none" />
          <path d="M22 18v8M18 22h8" strokeWidth="0.7" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="none" />
      <rect width="460" height="380" fill="url(#ba-grid)" stroke="none" />
      {/* one heavier registration frame, editorial corner mark */}
      <rect x="44" y="44" width="176" height="132" fill="none" strokeWidth="1.1" />
    </g>
  )
}

function Scatter({ stroke }: { stroke: string }) {
  const rnd = prand(97)
  const squares = Array.from({ length: 5 }, (_, i) => ({
    x: 30 + rnd() * 380,
    y: 24 + rnd() * 300,
    s: 8 + rnd() * 16,
    r: i % 2 === 0 ? 0 : 45,
  }))
  const circles = Array.from({ length: 4 }, () => ({
    x: 30 + rnd() * 380,
    y: 24 + rnd() * 300,
    r: 4 + rnd() * 9,
  }))
  return (
    <g fill="none" stroke={stroke} strokeWidth="0.9">
      {squares.map((q, i) => (
        <rect
          key={`s${i}`}
          x={q.x}
          y={q.y}
          width={q.s}
          height={q.s}
          transform={q.r ? `rotate(${q.r} ${q.x + q.s / 2} ${q.y + q.s / 2})` : undefined}
        />
      ))}
      {circles.map((c, i) => (
        <circle key={`c${i}`} cx={c.x} cy={c.y} r={c.r} />
      ))}
      {/* one oversized quiet arc anchoring the field */}
      <path d="M330 340 A 150 150 0 0 1 480 190" strokeWidth="1" />
    </g>
  )
}

const FIELDS: Record<BannerArtVariant, (p: { stroke: string }) => import('react').ReactElement> = {
  dots: Dots,
  stripes: Stripes,
  contour: Contour,
  lines: Lines,
  grid: Grid,
  scatter: Scatter,
}

export default function BannerArt({
  variant,
  tone = 'onLight',
  opacity = 0.1,
  className = '',
}: {
  variant: BannerArtVariant
  tone?: BannerArtTone
  /** Field-level opacity, tuned per page so text contrast stays AAA. */
  opacity?: number
  /** Absolute positioning + size, supplied by the caller (e.g. "right-0 top-0 h-full w-[420px]"). */
  className?: string
}) {
  const Field = FIELDS[variant]
  return (
    <div
      className={`pointer-events-none absolute overflow-hidden ${className}`}
      style={{ opacity }}
      aria-hidden="true"
    >
      <svg className="h-full w-full" viewBox="0 0 460 380" preserveAspectRatio="xMidYMid slice">
        <Field stroke={STROKE[tone]} />
      </svg>
    </div>
  )
}
