import { Reveal } from '@/components/Reveal'

const steps = [
  {
    t: 'Discover',
    d: 'Understand your business, users and current challenges. You get an honest read on whether I am the right fit.',
  },
  {
    t: 'Define',
    d: 'Agree priorities and what success looks like. You get a written scope with deliverables, timeline and commercials before anything starts.',
  },
  {
    t: 'Structure',
    d: 'Map the flows, screens and information architecture before pixels. Progress is visible weekly.',
  },
  {
    t: 'Design',
    d: 'Develop, test and refine the experience to developer-ready detail, so your team can build from it directly.',
  },
]

/** APPROACH — the four-stage process, tightened. No fixed-timeline claims. */
export default function HowIWork() {
  return (
    <section className="px-5 py-16 md:px-10 md:py-28" aria-labelledby="how-heading">
      <div className="mx-auto max-w-[1360px]">
        <Reveal delay={60}>
          <h2 id="how-heading" className="t-sec max-w-xl text-[var(--ink)]">
            A clear process. Direct collaboration.
          </h2>
        </Reveal>
        <ol className="mt-14 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal as="li" key={s.t} delay={i * 70}>
              <h3 className="t-sub text-[var(--ink)]">{s.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">{s.d}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
