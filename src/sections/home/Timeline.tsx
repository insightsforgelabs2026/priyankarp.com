/**
 * 20 YEARS → DIGITAL → WEB → MOBILE → ENTERPRISE → SAAS → AI
 * The studio's timeline, drawn from real product-design material:
 * a horizontal rail of era markers, each a small interface fragment.
 * Pure CSS/SVG — no generated artwork.
 */
const eras = [
  { era: 'Digital', note: 'Brands, campaigns, first websites', frag: 'banner' },
  { era: 'Web', note: 'Sites and web applications', frag: 'browser' },
  { era: 'Mobile', note: 'Responsive and app experiences', frag: 'phone' },
  { era: 'Enterprise', note: 'Multi-role, high-density software', frag: 'table' },
  { era: 'SaaS', note: 'Subscription products and dashboards', frag: 'chart' },
  { era: 'AI', note: 'Intelligence designed around human intent', frag: 'ai' },
] as const

function Frag({ kind }: { kind: (typeof eras)[number]['frag'] }) {
  const line = 'bg-[var(--on-dark-line)]'
  const accent = 'bg-[var(--brand-on-dark)]'
  switch (kind) {
    case 'banner':
      return (
        <div className="space-y-1.5">
          <div className={`h-2 w-4/5 ${accent}`} />
          <div className={`h-1.5 w-full ${line}`} />
          <div className={`h-1.5 w-3/5 ${line}`} />
        </div>
      )
    case 'browser':
      return (
        <div className={`border border-[var(--on-dark-line)]`}>
          <div className="flex gap-1 border-b border-[var(--on-dark-line)] px-1.5 py-1">
            <span className={`h-1 w-1 rounded-full ${line}`} />
            <span className={`h-1 w-1 rounded-full ${line}`} />
            <span className={`h-1 w-1 rounded-full ${line}`} />
          </div>
          <div className="space-y-1 p-1.5">
            <div className={`h-1.5 w-full ${line}`} />
            <div className={`h-1.5 w-2/3 ${accent}`} />
          </div>
        </div>
      )
    case 'phone':
      return (
        <div className="mx-auto w-7 border border-[var(--on-dark-line)] p-1">
          <div className={`mb-1 h-4 w-full ${line}`} />
          <div className={`h-1.5 w-full ${accent}`} />
        </div>
      )
    case 'table':
      return (
        <div className="space-y-1">
          {[0, 1, 2].map((r) => (
            <div key={r} className="flex gap-1">
              <div className={`h-1.5 w-1/4 ${r === 0 ? accent : line}`} />
              <div className={`h-1.5 w-1/4 ${line}`} />
              <div className={`h-1.5 w-1/4 ${line}`} />
              <div className={`h-1.5 w-1/4 ${line}`} />
            </div>
          ))}
        </div>
      )
    case 'chart':
      return (
        <div className="flex h-8 items-end gap-1">
          {[40, 65, 30, 80, 55, 95].map((h, i) => (
            <div key={i} className={`w-2 ${i === 5 ? accent : line}`} style={{ height: `${h}%` }} />
          ))}
        </div>
      )
    case 'ai':
      return (
        <div className="space-y-1.5">
          <div className={`h-1.5 w-3/5 ${line}`} />
          <div className={`flex items-center gap-1.5`}>
            <div className={`h-1.5 w-1.5 rounded-full ${accent}`} />
            <div className={`h-1.5 w-4/5 ${accent}`} />
          </div>
          <div className={`h-1.5 w-2/5 ${line}`} />
        </div>
      )
  }
}

export default function Timeline() {
  return (
    <div className="mt-12">
      <p className="t-meta text-[var(--on-dark-dim)]">20 years — the medium kept changing, the discipline didn’t</p>
      <ol className="mt-6 grid grid-cols-2 gap-px border border-[var(--on-dark-line)] bg-[var(--on-dark-line)] sm:grid-cols-3 lg:grid-cols-6">
        {eras.map((e, i) => (
          <li key={e.era} className="flex flex-col bg-[var(--bg-dark)] p-5">
            <span className="t-meta text-[var(--brand-on-dark)]">{String(i + 1).padStart(2, '0')}</span>
            <div className="mt-4 h-12">
              <Frag kind={e.frag} />
            </div>
            <span className="mt-4 text-sm font-extrabold tracking-[-0.01em] text-[var(--on-dark)]">{e.era}</span>
            <span className="mt-1 text-[12px] leading-snug text-[var(--on-dark-dim)]">{e.note}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}
