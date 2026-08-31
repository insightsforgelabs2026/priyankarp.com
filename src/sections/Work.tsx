import { Fade } from '@/components/anim'
import Stars from '@/sections/Cosmos'

function DawnPulseArt() {
  return (
    <div className="relative flex h-56 items-center justify-center overflow-hidden rounded-t-2xl bg-[radial-gradient(130%_130%_at_18%_8%,#4d4df5_0%,#1717e8_38%,#0a0e1c_100%)] md:h-64">
      <div className="w-[74%] rounded-xl border border-white/20 bg-white/10 p-4 shadow-2xl backdrop-blur-md">
        <div className="flex items-center justify-between font-mono2 text-[8px] uppercase tracking-[0.1em] text-white/75">
          <span>DawnPulse — Morning brief</span>
          <span>06:42 AM</span>
        </div>
        <div className="mt-4 flex items-end gap-1.5" aria-hidden>
          {[34, 58, 42, 76, 52, 88, 64, 95, 70, 48, 82, 60].map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-sm bg-white/85"
              style={{ height: `${h * 0.85}px`, opacity: 0.35 + (h / 100) * 0.65 }}
            />
          ))}
        </div>
        <div className="mt-4 flex gap-1.5">
          {['Sleep', 'Focus', 'Energy'].map((t) => (
            <span
              key={t}
              className="rounded-full border border-white/35 px-2.5 py-0.5 font-mono2 text-[8px] uppercase tracking-[0.08em] text-white/85"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
      <span className="absolute left-5 top-4 font-mono2 text-[9px] uppercase tracking-[0.1em] text-white/60">
        fig. 01 — data viz system
      </span>
    </div>
  )
}

function FrameworkFirstArt() {
  return (
    <div className="relative flex h-56 items-center justify-center overflow-hidden rounded-t-2xl bg-[radial-gradient(120%_120%_at_80%_0%,#7b5cff_0%,#1717e8_46%,#0a0e1c_100%)] md:h-64">
      <div className="grid w-[74%] grid-cols-3 gap-2.5">
        {['Button / Primary', 'Input / Search', 'Card / Metric', 'Modal / Confirm', 'Tabs / Nav', 'Toast / Alert'].map(
          (t, i) => (
            <div key={i} className="rounded-lg border border-white/25 bg-white/10 p-2.5 backdrop-blur-sm">
              <div className="flex gap-1" aria-hidden>
                <span className="h-1.5 w-1.5 rounded-full bg-white/90" />
                <span className="h-1.5 w-1.5 rounded-full border border-white/60" />
              </div>
              <div className="mt-2 h-4 rounded border border-dashed border-white/45" aria-hidden />
              <p className="mt-2 font-mono2 text-[7px] uppercase tracking-[0.06em] text-white/80">{t}</p>
            </div>
          )
        )}
      </div>
      <span className="absolute left-5 top-4 font-mono2 text-[9px] uppercase tracking-[0.1em] text-white/60">
        fig. 01 — component library
      </span>
    </div>
  )
}

const projects = [
  {
    n: '001',
    name: 'DawnPulse',
    scope: 'UX Research · Product Design',
    desc: 'A wellness-tech platform rethought from first tap to daily habit — research, flows and a data-visualization language that makes personal metrics feel effortless.',
    art: <DawnPulseArt />,
    status: 'Ongoing — 2026',
  },
  {
    n: '002',
    name: 'FrameworkFirst',
    scope: 'Design System · UX Architecture',
    desc: 'A system-first UX foundation for a growing product team — tokens, components and documentation so every release ships consistently, without slowing down.',
    art: <FrameworkFirstArt />,
    status: 'Ongoing — 2026',
  },
]

export default function Work() {
  return (
    <section id="work" className="relative overflow-hidden bg-[var(--navy-soft)] px-5 py-24 md:px-10 md:py-36">
      <Stars count={30} />
      <div className="relative z-10 mx-auto max-w-6xl">
        <Fade className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono2 text-[11px] uppercase tracking-[0.14em] text-[var(--violet)]">
              Client work
            </p>
            <h2 className="mt-4 text-4xl font-extralight tracking-[-0.01em] text-white md:text-6xl">
              Currently <span className="grad-text font-light">shipping.</span>
            </h2>
          </div>
          <p className="max-w-xs text-sm font-light leading-relaxed text-[var(--paper-dim)]">
            Two active UX engagements. Full case studies are shared on request
            — client work stays under NDA.
          </p>
        </Fade>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((p, i) => (
            <Fade key={p.n} delay={i * 0.1}>
              <article
                data-cursor="View"
                className="glass-card group overflow-hidden rounded-2xl transition-transform duration-500 hover:-translate-y-1.5"
              >
                <div className="transition-transform duration-700 ease-out group-hover:scale-[1.02]">
                  {p.art}
                </div>
                <div className="p-6 md:p-8">
                  <div className="flex items-baseline justify-between">
                    <h3 className="text-2xl font-light text-white md:text-3xl">{p.name}</h3>
                    <span className="font-mono2 text-[10px] uppercase tracking-[0.1em] text-[var(--paper-dim)]">
                      {p.n}
                    </span>
                  </div>
                  <p className="grad-text mt-1.5 font-mono2 text-[10px] uppercase tracking-[0.12em]">
                    {p.scope}
                  </p>
                  <p className="mt-4 text-sm font-light leading-relaxed text-[var(--paper-dim)]">
                    {p.desc}
                  </p>
                  <div className="mt-6 flex items-center justify-between border-t border-[var(--line)] pt-5">
                    <span className="flex items-center gap-2 font-mono2 text-[10px] uppercase tracking-[0.1em] text-[var(--paper-dim)]">
                      <span className="pulse-dot inline-block h-1.5 w-1.5 rounded-full bg-[var(--violet)]" />
                      {p.status}
                    </span>
                    <span className="text-sm text-[var(--paper-dim)] transition-transform duration-300 group-hover:translate-x-1 group-hover:text-white">
                      →
                    </span>
                  </div>
                </div>
              </article>
            </Fade>
          ))}
        </div>

        <Fade delay={0.15}>
          <div className="mt-10 flex flex-col items-center justify-between gap-5 rounded-2xl border border-dashed border-[var(--line)] px-7 py-7 md:flex-row">
            <p className="text-center text-sm font-light text-[var(--paper-dim)] md:text-left">
              Your product could be the third case study here.
            </p>
            <a href="mailto:hello@priyankarp.com?subject=New project" data-cursor="Start" className="btn-pill !py-2.5 !text-[13px]">
              Start a project <span aria-hidden>→</span>
            </a>
          </div>
        </Fade>
      </div>
    </section>
  )
}
