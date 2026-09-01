import { Link } from 'react-router'
import { Fade } from '@/components/anim'

const sectors = [
  {
    t: 'SaaS & Analytics',
    d: 'Data-dense products where clarity is the feature.',
    proof: 'DawnPulse — marketing analytics',
    to: '/work/dawnpulse',
  },
  {
    t: 'AI Products',
    d: 'Interfaces that make machine output trustworthy.',
    proof: 'DawnPulse — plain-language AI reporting',
    to: '/work/dawnpulse',
  },
  {
    t: 'EdTech',
    d: 'Learning systems structured for real progress.',
    proof: 'Framework First — learning platform',
    to: '/work/frameworkfirst',
  },
  {
    t: 'B2B & Enterprise',
    d: 'Role-heavy workflows simplified end to end.',
    proof: '20 years across enterprise UX & web',
    to: '/about',
  },
]

export default function Industries() {
  return (
    <section className="bg-[var(--navy)] px-5 py-24 md:px-10 md:py-32" aria-labelledby="industries-heading">
      <div className="mx-auto max-w-6xl">
        <Fade>
          <p className="eyebrow text-[var(--paper-faint)]">Experience across</p>
          <h2
            id="industries-heading"
            className="mt-5 max-w-3xl text-4xl font-bold !leading-[1.1] tracking-[-0.015em] text-[var(--ink)] md:text-5xl"
          >
            Sectors where this work has <span className="accent-text">shipped.</span>
          </h2>
          <p className="mt-5 max-w-xl text-sm font-normal !leading-relaxed text-[var(--paper-dim)] md:text-base">
            Not a logo wall — the sectors below are backed by case studies you
            can read in full, from problem to shipped result.
          </p>
        </Fade>
        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--line)] sm:grid-cols-2 lg:grid-cols-4">
          {sectors.map((s, i) => (
            <Fade key={s.t} delay={i * 0.06} className="bg-white">
              <Link to={s.to} className="group flex h-full flex-col gap-3 p-7 transition-colors hover:bg-[var(--bg-secondary)]">
                <h3 className="text-xl font-bold !leading-[1.3] text-[var(--ink)]">{s.t}</h3>
                <p className="text-sm font-normal !leading-relaxed text-[var(--paper-dim)]">{s.d}</p>
                <span className="mt-auto pt-4 text-[12px] font-bold uppercase tracking-[0.08em] text-[var(--paper-faint)] transition-colors group-hover:text-[var(--blue)]">
                  {s.proof} <span aria-hidden>→</span>
                </span>
              </Link>
            </Fade>
          ))}
        </div>
      </div>
    </section>
  )
}
