import { Link } from 'react-router'
import { Fade } from '@/components/anim'

const facts = [
  { v: '20', l: 'years across UX, product design and front-end development' },
  { v: '02', l: 'shipped case studies, documented from problem to result' },
  { v: '01', l: 'senior designer, directly responsible for the work' },
]

/**
 * Section 09 — Proof. Only legitimate, verifiable facts.
 * No invented statistics, clients or testimonials.
 */
export default function Proof() {
  return (
    <section
      className="bg-[var(--bg-secondary)] px-5 py-24 md:px-10 md:py-32"
      aria-labelledby="proof-heading"
    >
      <div className="mx-auto max-w-6xl">
        <Fade>
          <p className="eyebrow text-[var(--paper-faint)]">Proof</p>
          <h2
            id="proof-heading"
            className="mt-6 max-w-3xl text-4xl font-bold !leading-[1.08] tracking-[-0.015em] text-[var(--ink)] md:text-6xl"
          >
            Evidence, <span className="accent-text">not adjectives.</span>
          </h2>
        </Fade>

        <dl className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--line)] sm:grid-cols-3">
          {facts.map((f, i) => (
            <Fade
              key={f.l}
              delay={i * 0.08}
              className="flex h-full flex-col gap-3 bg-white px-7 py-10 md:px-9 md:py-12"
            >
              <dt className="sr-only">{f.l}</dt>
              <dd className="text-5xl font-extrabold !leading-none tracking-[-0.03em] text-[var(--ink)] md:text-6xl">
                {f.v}
              </dd>
              <dd className="text-[13px] font-medium !leading-relaxed text-[var(--paper-dim)]">
                {f.l}
              </dd>
            </Fade>
          ))}
        </dl>

        <Fade delay={0.15}>
          <div className="mt-8 flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
            <p className="max-w-xl text-sm font-normal !leading-relaxed text-[var(--paper-dim)]">
              Client names and direct references are available on request —
              with the client’s permission. The case studies show the work;
              the conversations confirm it.
            </p>
            <Link to="/work" className="link-tertiary shrink-0">
              Read the case studies <span aria-hidden>→</span>
            </Link>
          </div>
        </Fade>
      </div>
    </section>
  )
}
