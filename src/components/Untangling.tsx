import { useEffect, useRef } from 'react'

/**
 * THE UNTANGLING — the studio's signature interaction.
 *
 * A field of abstract product-interface fragments (panels, lines, labels,
 * toggles, chart bars — the "noise" of a complex product) that, as the hero
 * scrolls, resolve into a clean, ordered grid. Complexity made clear — live.
 *
 * Pure SVG + CSS transform driven by scroll progress. No WebGL, no scroll
 * hijacking, no library. Fully keyboard/touch safe (it's decorative and
 * aria-hidden). Under prefers-reduced-motion the fragments render already
 * resolved into their final grid — the meaning survives without motion.
 */

interface Frag {
  x: number // scattered position (viewBox units)
  y: number
  r: number // scattered rotation (deg)
  gx: number // resolved grid position
  gy: number
  w: number
  h: number
  kind: 'panel' | 'line' | 'bar' | 'dot' | 'label'
}

const VBW = 560
const VBH = 560

// Resolved grid: 4 columns × 5 rows of cells, ordered.
const cellW = 116
const cellH = 72
const gridX = 40
const gridY = 60
const colGap = 16
const rowGap = 16

function gridPos(i: number) {
  const col = i % 4
  const row = Math.floor(i / 4)
  return { gx: gridX + col * (cellW + colGap), gy: gridY + row * (cellH + rowGap) }
}

// Deterministic pseudo-random scatter (stable across renders).
function seeded(i: number) {
  const s = Math.sin(i * 127.1 + 311.7) * 43758.5453
  return s - Math.floor(s)
}

const KINDS: Frag['kind'][] = ['panel', 'line', 'bar', 'label', 'panel', 'dot', 'line', 'panel', 'bar', 'label', 'panel', 'line', 'dot', 'panel', 'bar', 'label', 'line', 'panel', 'dot', 'bar']

const FRAGS: Frag[] = KINDS.map((kind, i) => {
  const { gx, gy } = gridPos(i)
  return {
    kind,
    gx,
    gy,
    // scattered start: spread across the field, some off-axis
    x: 30 + seeded(i) * (VBW - 160),
    y: 20 + seeded(i + 40) * (VBH - 120),
    r: (seeded(i + 80) - 0.5) * 40,
    w: kind === 'line' ? 70 : kind === 'label' ? 54 : kind === 'dot' ? 8 : cellW,
    h: kind === 'line' || kind === 'label' ? 3 : kind === 'bar' ? 40 : kind === 'dot' ? 8 : cellH,
  }
})

export default function Untangling() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (reduced.matches) return // render resolved; no scroll listener
    const el = ref.current
    if (!el) return
    let raf = 0
    const update = () => {
      // 0 = fully scattered at hero top; resolves as the hero scrolls away,
      // fully ordered once 60% of the hero has passed.
      const rect = el.getBoundingClientRect()
      const raw = -rect.top / (rect.height * 0.6)
      const p = Math.min(1, Math.max(0, raw))
      el.style.setProperty('--untangle', p.toFixed(3))
    }
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div
      ref={ref}
      className="untangle pointer-events-none absolute inset-0 hidden items-center justify-end overflow-hidden md:flex"
      aria-hidden
      style={{ ['--untangle' as string]: '0' }}
    >
      <svg
        viewBox={`0 0 ${VBW} ${VBH}`}
        className="h-[120%] w-auto pr-4 lg:pr-10"
        style={{ maxWidth: '46%' }}
      >
        {FRAGS.map((f, i) => (
          <Fragment key={i} f={f} />
        ))}
        {/* the resolved grid frame, fades in as fragments settle */}
        <rect
          x={gridX - 14}
          y={gridY - 18}
          width={4 * cellW + 3 * colGap + 28}
          height={5 * cellH + 4 * rowGap + 36}
          fill="none"
          stroke="rgba(139,139,255,0.35)"
          strokeWidth="1"
          className="untangle-frame"
        />
      </svg>
    </div>
  )
}

function Fragment({ f }: { f: Frag }) {
  // Interpolate scattered → resolved by --untangle via CSS calc.
  // We bake the two endpoints as CSS custom properties and let the transform mix.
  const style = {
    ['--sx' as string]: `${f.x}px`,
    ['--sy' as string]: `${f.y}px`,
    ['--sr' as string]: `${f.r}deg`,
    ['--gx' as string]: `${f.gx}px`,
    ['--gy' as string]: `${f.gy}px`,
  }
  const stroke = 'rgba(139,139,255,0.55)'
  const fill = 'none'
  const common = {
    className: 'untangle-frag',
    style,
  }
  switch (f.kind) {
    case 'panel':
      return <rect width={f.w} height={f.h} rx="3" stroke={stroke} fill={fill} {...common} />
    case 'line':
      return <line x1="0" y1="0" x2={f.w} y2="0" stroke={stroke} strokeWidth="2" {...common} />
    case 'label':
      return <line x1="0" y1="0" x2={f.w} y2="0" stroke={stroke} strokeWidth="3" strokeDasharray="6 4" {...common} />
    case 'bar':
      return (
        <g {...common}>
          <rect width={f.w} height={f.h} stroke={stroke} fill={fill} />
          <rect width={f.w} height={f.h * 0.55} y={f.h * 0.45} fill="rgba(23,23,232,0.5)" stroke="none" />
        </g>
      )
    case 'dot':
      return <circle cx={f.w / 2} cy={f.h / 2} r={f.w / 2} fill="#1717E8" {...common} />
  }
}
