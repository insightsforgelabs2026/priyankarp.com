import { Fade } from '@/components/anim'

const reasons = [
  {
    n: '01',
    title: 'Senior experience',
    desc: '20 years across digital design — 10+ in UX and product, 10+ in web design and front-end development.',
  },
  {
    n: '02',
    title: 'Design + technology',
    desc: 'UX, visual design and front-end understanding in one person. Every decision is made knowing exactly how it will be built — and what it will cost to maintain.',
  },
  {
    n: '03',
    title: 'Direct collaboration',
    desc: 'You work with the person doing the work. No account managers, no handoffs, no game of telephone between you and the design.',
  },
  {
    n: '04',
    title: 'End-to-end thinking',
    desc: 'Strategy through UX and UI to implementation. The shipped product matches the design intent because the same hand carries it all the way.',
  },
]

export default function Why() {
  return (
    <section className="bg-[var(--navy-soft)] px-5 py-24 md:px-10 md:py-32" aria-labelledby="why-heading">
      <div className="mx-auto max-w-6xl">
        <Fade>
          <p className="eyebrow text-[var(--paper-faint)]">Why Priyankar</p>
          <h2 id="why-heading" className="mt-5 max-w-3xl text-4xl font-bold !leading-[1.08] tracking-[-0.015em] text-[var(--ink)] md:text-6xl">
            Small by design. <span className="accent-text">Senior by default.</span>
          </h2>
          <p className="mt-5 max-w-xl text-sm font-normal !leading-relaxed text-[var(--paper-dim)] md:text-base">
            You work directly with the designer responsible for the work —
            one senior practitioner across the whole experience.
          </p>
        </Fade>
        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--line)] sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((r, i) => (
            <Fade key={r.n} delay={i * 0.06} className="bg-[var(--navy-soft)]">
              <div className="flex h-full flex-col gap-4 p-7 md:p-8">
                <span className="text-[var(--paper-faint)] text-sm font-extrabold">/{r.n}</span>
                <h3 className="text-xl font-bold !leading-[1.3] text-[var(--ink)]">{r.title}</h3>
                <p className="text-sm font-normal !leading-relaxed text-[var(--paper-dim)]">{r.desc}</p>
              </div>
            </Fade>
          ))}
        </div>
      </div>
    </section>
  )
}
