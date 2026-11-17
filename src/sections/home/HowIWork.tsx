import { Reveal } from '@/components/Reveal'
import SectionTag from '@/components/SectionTag'

const steps = [
  {
    n: '01',
    t: 'Discover',
    d: 'Understand your business, users and current challenges.',
  },
  {
    n: '02',
    t: 'Define',
    d: 'Agree on priorities, requirements and what success should look like.',
  },
  {
    n: '03',
    t: 'Structure',
    d: 'Map the flows, screens and information architecture before pixels.',
  },
  {
    n: '04',
    t: 'Design',
    d: 'Develop, test and refine the experience to developer-ready detail.',
  },
]

/** PROCESS — master brief §7.4. Four stages, concise, no fixed-timeline claims. */
export default function HowIWork() {
  return (
    <section className="px-5 py-16 md:px-10 md:py-24" aria-labelledby="how-heading">
      <div className="mx-auto max-w-[1360px]">
        <Reveal delay={60}>
          <SectionTag label="Process" className="max-w-md" />
          <h2 id="how-heading" className="t-sec mt-6 max-w-xl text-[var(--ink)]">
            A clear process. Direct collaboration.
          </h2>
        </Reveal>
        <ol className="mt-14 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal as="li" key={s.n} delay={i * 70} className="border-t border-[var(--border)] pt-6">
              <p aria-hidden className="text-sm font-semibold tracking-[0.12em] text-[var(--brand-text)]">{s.n}</p>
              <h3 className="t-sub mt-3 text-[var(--ink)]">{s.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">{s.d}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
