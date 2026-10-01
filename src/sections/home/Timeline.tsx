/**
 * 20 YEARS → DIGITAL → WEB → MOBILE → ENTERPRISE → SAAS → AI
 * The studio's timeline as a plain editorial list — no decorative fragments.
 */
const eras = [
  { era: 'Digital', note: 'Brands, campaigns, first websites' },
  { era: 'Web', note: 'Sites and web applications' },
  { era: 'Mobile', note: 'Responsive and app experiences' },
  { era: 'Enterprise', note: 'Multi-role, high-density software' },
  { era: 'SaaS', note: 'Subscription products and dashboards' },
  { era: 'AI', note: 'Intelligence designed around human intent' },
] as const

export default function Timeline() {
  return (
    <div className="mt-12">
      <p className="t-meta text-[var(--on-dark-dim)]">20 years — the medium kept changing, the discipline didn’t</p>
      <ol className="mt-6 border-t border-[var(--on-dark-line)]">
        {eras.map((e) => (
          <li
            key={e.era}
            className="grid grid-cols-1 gap-1 border-b border-[var(--on-dark-line)] py-5 sm:grid-cols-12 sm:items-baseline sm:gap-6"
          >
            <h3 className="text-base font-extrabold tracking-[-0.01em] text-[var(--on-dark)] sm:col-span-3">
              {e.era}
            </h3>
            <span className="text-[14px] leading-relaxed text-[var(--on-dark-dim)] sm:col-span-9">{e.note}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}
