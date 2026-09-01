/**
 * HeroMock — floating product-mockup cluster for the hero, Stripe-style.
 * Pure CSS/SVG illustrations of what the studio ships: a product interface,
 * the code behind it, and the enquiry it produces. Illustrative, no invented
 * metrics. Hidden from assistive tech; floats only when motion is allowed.
 */
export default function HeroMock({ className = '' }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none select-none ${className}`}>
      <div className="hm-stage relative h-full w-full">
        {/* ── product interface card ─────────────────────────── */}
        <div className="hm-card hm-main absolute right-0 top-6 w-[300px] rounded-2xl border border-[var(--line)] bg-white shadow-[0_24px_60px_-24px_rgba(16,16,24,0.28)] xl:w-[340px]">
          <div className="flex items-center gap-1.5 border-b border-[var(--line)] px-4 py-3">
            <span className="h-2 w-2 rounded-full bg-[rgba(16,16,24,0.16)]" />
            <span className="h-2 w-2 rounded-full bg-[rgba(16,16,24,0.16)]" />
            <span className="h-2 w-2 rounded-full bg-[rgba(16,16,24,0.16)]" />
            <span className="ml-3 h-2 w-24 rounded-full bg-[rgba(16,16,24,0.08)]" />
          </div>
          <div className="space-y-4 p-5">
            <div className="h-2.5 w-3/5 rounded-full bg-[rgba(16,16,24,0.55)]" />
            <div className="h-2 w-4/5 rounded-full bg-[rgba(16,16,24,0.12)]" />
            <div className="h-2 w-2/3 rounded-full bg-[rgba(16,16,24,0.12)]" />
            {/* sparkline */}
            <svg viewBox="0 0 260 72" className="mt-2 w-full">
              <path
                d="M0 58 L30 50 L60 54 L90 38 L120 44 L150 26 L180 32 L210 16 L240 22 L260 8"
                fill="none"
                stroke="#1717E8"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <path
                d="M0 58 L30 50 L60 54 L90 38 L120 44 L150 26 L180 32 L210 16 L240 22 L260 8 V72 H0 Z"
                fill="rgba(23,23,232,0.07)"
              />
            </svg>
            {/* bar row */}
            <div className="flex items-end gap-2 pt-1">
              {[42, 64, 38, 78, 56, 88, 70].map((h, i) => (
                <span
                  key={i}
                  className="w-full rounded-sm bg-[rgba(16,16,24,0.14)]"
                  style={{ height: `${h * 0.5}px` }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* ── code card ──────────────────────────────────────── */}
        <div className="hm-card hm-code absolute -left-2 top-52 w-[240px] rounded-xl border border-[rgba(240,240,236,0.14)] bg-[#101024] p-4 font-mono text-[10.5px] !leading-[1.7] shadow-[0_20px_50px_-20px_rgba(16,16,24,0.45)] xl:top-60 xl:w-[260px]">
          <div className="text-[rgba(240,240,236,0.68)]">/* what ships */</div>
          <div>
            <span className="text-[#8f8ff5]">.btn-pill</span>{' '}
            <span className="text-[rgba(240,240,236,0.85)]">{'{'}</span>
          </div>
          <div className="pl-4">
            <span className="text-[rgba(240,240,236,0.72)]">background:</span>{' '}
            <span className="text-[#b7b7ff]">#1717E8</span>
            <span className="text-[rgba(240,240,236,0.85)]">;</span>
          </div>
          <div className="pl-4">
            <span className="text-[rgba(240,240,236,0.72)]">border-radius:</span>{' '}
            <span className="text-[#b7b7ff]">999px</span>
            <span className="text-[rgba(240,240,236,0.85)]">;</span>
          </div>
          <div>
            <span className="text-[rgba(240,240,236,0.85)]">{'}'}</span>
          </div>
          <div className="mt-2">
            <span className="text-[#8f8ff5]">:focus-visible</span>{' '}
            <span className="text-[rgba(240,240,236,0.85)]">{'{ outline: 2px solid }'}</span>
          </div>
        </div>

        {/* ── enquiry notification card ──────────────────────── */}
        <div className="hm-card hm-note absolute -bottom-4 right-10 flex w-[230px] items-center gap-3 rounded-xl border border-[var(--line)] bg-white px-4 py-3.5 shadow-[0_16px_40px_-16px_rgba(16,16,24,0.3)]">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#1717E8]">
            <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" className="h-4 w-4">
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m3 7 9 6 9-6" />
            </svg>
          </span>
          <span>
            <span className="block text-[12px] font-bold text-[var(--ink)]">New project</span>
            <span className="block text-[11px] font-medium text-[var(--paper-dim)]">
              Product design engagement
            </span>
          </span>
        </div>
      </div>
    </div>
  )
}
