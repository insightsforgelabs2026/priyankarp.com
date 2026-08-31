import { Fade } from '@/components/anim'

const reasons = [
  {
    n: '01',
    title: 'Senior-only execution',
    desc: 'Every deliverable — research plan to final spec — is produced by a designer with twenty years in the field. Nothing is delegated down.',
  },
  {
    n: '02',
    title: 'Direct collaboration',
    desc: 'You work with the person doing the work. Decisions happen in the conversation, not in a chain of account managers.',
  },
  {
    n: '03',
    title: 'Product-focused UX thinking',
    desc: 'Design decisions are tied to product strategy, user workflows and measurable goals — usability that moves business metrics.',
  },
  {
    n: '04',
    title: 'Structured, fast onboarding',
    desc: 'Stakeholder alignment, research planning and early prototypes in week one. Momentum starts immediately, not after kickoff theatre.',
  },
  {
    n: '05',
    title: 'Systems that outlive the engagement',
    desc: 'Reusable components, tokens and documentation your internal team keeps building on long after handoff.',
  },
  {
    n: '06',
    title: 'Developer-ready delivery',
    desc: 'Specs, states and edge cases documented so engineering implements what was designed — without a translation layer.',
  },
]

export default function Why() {
  return (
    <section id="why" className="bg-[var(--lav)] px-5 py-24 text-[var(--ink)] md:px-10 md:py-36">
      <div className="mx-auto max-w-6xl">
        <Fade className="text-center">
          <h2 className="text-4xl font-extralight tracking-[-0.01em] md:text-6xl">
            Why product teams partner with <span className="grad-text font-light">Priyankar P</span>
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-sm font-light leading-relaxed text-[var(--lav-dim)] md:text-base">
            The depth of an agency, the accountability of a principal designer.
          </p>
        </Fade>

        <div className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[var(--light-line)] bg-[var(--light-line)] sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r, i) => (
            <Fade key={r.n} delay={i * 0.06} className="bg-[var(--lav)]">
              <div className="group flex h-full flex-col gap-4 p-7 transition-colors duration-300 hover:bg-white md:p-8">
                <span className="font-mono2 text-[11px] font-medium text-[var(--blue)]">/{r.n}</span>
                <h3 className="text-xl font-light leading-snug">{r.title}</h3>
                <p className="text-sm font-light leading-relaxed text-[var(--lav-dim)]">{r.desc}</p>
              </div>
            </Fade>
          ))}
        </div>
      </div>
    </section>
  )
}
