import { Link } from 'react-router'

/**
 * Hero right-side composition — one cohesive, code-built product-interface
 * scene (no image assets): an enterprise SaaS dashboard with an integrated
 * AI insight panel and a restrained connector between them.
 * All content is illustrative product UI drawn in the site palette.
 */
export default function HeroVisual() {
  const kpis = [
    { label: 'Activation rate', value: '64%', delta: '+6.2 pts', up: true },
    { label: 'Approval cycle', value: '2.4 days', delta: '−18%', up: true },
    { label: 'Open escalations', value: '7', delta: '3 due today', up: false },
  ]

  const rows = [
    { name: 'Vendor onboarding', owner: 'Ops', status: 'In review', tone: '#8b8bff' },
    { name: 'Q3 compliance check', owner: 'Legal', status: 'Blocked', tone: '#e8a13c' },
    { name: 'EMEA rollout', owner: 'Product', status: 'On track', tone: '#3cc98a' },
  ]

  return (
    <div className="relative mx-auto w-full max-w-[580px] pb-16 md:pb-36">
      {/* soft cobalt light anchoring the composition to the background */}
      <div
        className="pointer-events-none absolute -inset-12 rounded-full"
        aria-hidden
        style={{ background: 'radial-gradient(closest-side, rgba(23,23,232,0.20), transparent)' }}
      />

      {/* A. primary product interface — enterprise SaaS dashboard */}
      <div
        aria-hidden
        className="relative overflow-hidden rounded-[var(--r-xl)] border border-[var(--on-dark-line)] bg-[#10152b] shadow-[0_32px_72px_rgba(0,0,0,0.45)]"
      >
        <div className="flex">
          {/* compact sidebar */}
          <div className="hidden w-12 shrink-0 flex-col items-center gap-4 border-r border-[var(--on-dark-line)] py-4 sm:flex">
            <span className="h-3 w-3 rounded-[3px] bg-[var(--brand)]" />
            <span className="mt-1 h-1.5 w-5 rounded-full bg-[#aab0ff]" />
            <span className="h-1.5 w-5 rounded-full bg-[#39415e]" />
            <span className="h-1.5 w-5 rounded-full bg-[#39415e]" />
            <span className="h-1.5 w-5 rounded-full bg-[#39415e]" />
            <span className="mt-auto h-6 w-6 rounded-full bg-[#232a45]" />
          </div>

          {/* main panel */}
          <div className="min-w-0 flex-1 p-4 sm:p-5">
            {/* topbar */}
            <div className="flex items-center justify-between gap-3">
              <p className="text-[13px] font-bold text-[var(--on-dark)]">Operations overview</p>
              <div className="flex items-center gap-2">
                <span className="hidden h-6 w-28 rounded-[var(--r-md)] border border-[var(--on-dark-line)] bg-[#0b1020] sm:block" />
                <span className="h-6 w-6 rounded-full bg-[#232a45]" />
              </div>
            </div>

            {/* KPI row */}
            <div className="mt-4 grid grid-cols-3 gap-2.5">
              {kpis.map((k) => (
                <div key={k.label} className="rounded-[var(--r-md)] border border-[var(--on-dark-line)] bg-[#0c1122] p-2.5 sm:p-3">
                  <p className="truncate text-[9px] font-semibold uppercase tracking-[0.08em] text-[#9aa1bc]">{k.label}</p>
                  <p className="mt-1.5 text-[15px] font-extrabold leading-none text-[var(--on-dark)] sm:text-base">{k.value}</p>
                  <p className={`mt-1.5 text-[9px] font-semibold ${k.up ? 'text-[#3cc98a]' : 'text-[#e8a13c]'}`}>{k.delta}</p>
                </div>
              ))}
            </div>

            {/* chart — SVG line, cobalt */}
            <div className="mt-2.5 rounded-[var(--r-md)] border border-[var(--on-dark-line)] bg-[#0c1122] p-3">
              <div className="flex items-center justify-between">
                <p className="text-[10px] font-semibold text-[#c3c7d9]">Weekly throughput</p>
                <p className="text-[9px] text-[#9aa1bc]">Last 12 weeks</p>
              </div>
              <svg viewBox="0 0 320 84" className="mt-2 h-20 w-full" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="hv-area" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#1717e8" stopOpacity="0.35" />
                    <stop offset="1" stopColor="#1717e8" stopOpacity="0" />
                  </linearGradient>
                </defs>
                {[21, 42, 63].map((y) => (
                  <line key={y} x1="0" y1={y} x2="320" y2={y} stroke="#232a45" strokeWidth="1" />
                ))}
                <path
                  d="M0,62 C30,58 45,64 70,52 C95,40 110,48 135,38 C160,28 175,40 200,30 C225,20 245,30 270,18 C290,10 305,14 320,8 L320,84 L0,84 Z"
                  fill="url(#hv-area)"
                />
                <path
                  d="M0,62 C30,58 45,64 70,52 C95,40 110,48 135,38 C160,28 175,40 200,30 C225,20 245,30 270,18 C290,10 305,14 320,8"
                  fill="none"
                  stroke="#5c5cff"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <circle cx="270" cy="18" r="3" fill="#5c5cff" stroke="#0c1122" strokeWidth="1.5" />
              </svg>
            </div>

            {/* workflow rows */}
            <div className="mt-2.5 space-y-1.5">
              {rows.map((r) => (
                <div
                  key={r.name}
                  className="flex items-center gap-2.5 rounded-[var(--r-md)] border border-[var(--on-dark-line)] bg-[#0c1122] px-3 py-2"
                >
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: r.tone }} />
                  <p className="min-w-0 flex-1 truncate text-[11px] font-semibold text-[#c3c7d9]">{r.name}</p>
                  <p className="hidden text-[9px] text-[#9aa1bc] sm:block">{r.owner}</p>
                  <p className="rounded-full border border-[var(--on-dark-line)] px-2 py-0.5 text-[9px] font-semibold text-[#c3c7d9]">{r.status}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* C. workflow connector — dashboard to AI panel */}
      <svg aria-hidden className="absolute bottom-28 left-10 hidden h-16 w-24 md:block" viewBox="0 0 96 64" fill="none">
        <path d="M88 0 C88 34 40 30 12 56" stroke="#5c5cff" strokeOpacity="0.55" strokeWidth="1.5" strokeDasharray="1 5" strokeLinecap="round" />
        <circle cx="12" cy="56" r="2.5" fill="#5c5cff" />
      </svg>

      {/* B. secondary AI interface — insight panel */}
      <div className="relative mt-4 rounded-[var(--r-xl)] border border-[#3b3bd8] bg-[#121737] p-4 shadow-[0_24px_56px_rgba(0,0,0,0.5)] sm:p-5 md:absolute md:left-0 md:top-full md:-mt-16 md:w-[76%]">
        <div className="flex items-center gap-2">
          <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden>
            <path d="M7 0l1.6 4.4L13 6l-4.4 1.6L7 12 5.4 7.6 1 6l4.4-1.6L7 0z" fill="#8b8bff" />
          </svg>
          <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#aab0ff]">AI insight</p>
        </div>
        <p className="mt-2.5 text-[13px] leading-relaxed text-[var(--on-dark)]">
          Approval cycle time rose 18% this sprint. Most delays sit at the legal review step —
          two escalations are due today.
        </p>
        <Link
          to="/services/ai-ml-experience"
          className="u-link mt-3 inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#aab0ff]"
        >
          View recommendation →
        </Link>
      </div>
    </div>
  )
}
