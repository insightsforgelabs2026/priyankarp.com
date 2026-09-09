import { Fade, WordReveal } from '@/components/anim'

/** The six disciplines, scattered → organized. */
const scattered = [
  { label: 'Brand', x: 4, y: 6, r: -8 },
  { label: 'Digital', x: 48, y: 0, r: 6 },
  { label: 'Product', x: 14, y: 30, r: 4 },
  { label: 'AI', x: 58, y: 27, r: -10 },
  { label: 'Creative', x: 8, y: 56, r: 9 },
  { label: 'Technology', x: 50, y: 52, r: -4 },
]

/**
 * Problem section — editorial split: statement left, a bespoke graphic right.
 * The graphic IS the argument: scattered disciplines converge into one
 * aligned, connected system.
 */
export default function Pov() {
  return (
    <section
      className="border-y border-[var(--border)] bg-[var(--bg-primary)] px-5 py-24 md:px-12 md:py-36"
      aria-labelledby="pov-heading"
    >
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-14 lg:grid-cols-12">
        {/* statement */}
        <div className="lg:col-span-6">
          <Fade>
            <p className="rail-label">The problem</p>
          </Fade>
          <WordReveal
            as="h2"
            text="Complex ideas shouldn't create complicated experiences."
            className="display-sec mt-8 max-w-2xl !normal-case text-[var(--ink)] md:mt-12"
            stagger={0.05}
          />
          <Fade className="mt-8 max-w-xl">
            <p className="text-base font-normal !leading-relaxed text-[var(--text-secondary)] md:text-lg">
              Products become difficult when information, interaction, technology
              and communication don't work together. We bring those pieces into
              one clear experience.
            </p>
          </Fade>
        </div>

        {/* graphic — fragments becoming a system */}
        <Fade delay={0.1} className="lg:col-span-6">
          <div aria-hidden className="mx-auto w-full max-w-lg pt-6">
            {/* scattered */}
            <div className="relative h-44 md:h-52">
              {scattered.map((c) => (
                <span
                  key={c.label}
                  className="absolute border border-[var(--border-strong)] bg-white px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--ink)]"
                  style={{ left: `${c.x}%`, top: `${c.y}%`, transform: `rotate(${c.r}deg)` }}
                >
                  {c.label}
                </span>
              ))}
            </div>
            {/* convergence arrow */}
            <div className="my-3 flex items-center justify-center gap-3">
              <span className="h-px w-16 bg-[var(--border-strong)]" />
              <span className="text-sm font-bold text-[var(--brand)]">↓</span>
              <span className="h-px w-16 bg-[var(--border-strong)]" />
            </div>
            {/* one system */}
            <div className="border-2 border-[var(--brand)] bg-white p-4 md:p-5">
              <div className="grid grid-cols-3 gap-2">
                {['Brand', 'Digital', 'Product', 'AI', 'Creative', 'Technology'].map((d) => (
                  <span
                    key={d}
                    className="bg-[var(--pale-cobalt)] px-2 py-2.5 text-center text-[10.5px] font-bold uppercase tracking-[0.1em] text-[var(--brand)]"
                  >
                    {d}
                  </span>
                ))}
              </div>
              <p className="mt-4 text-center text-[10px] font-bold uppercase tracking-[0.22em] text-[var(--text-muted)]">
                One clear experience
              </p>
            </div>
          </div>
        </Fade>
      </div>
    </section>
  )
}
