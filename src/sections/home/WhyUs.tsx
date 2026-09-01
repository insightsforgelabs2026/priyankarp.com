import { Link } from 'react-router'
import { Fade } from '@/components/anim'

const reasons = [
  {
    n: '01',
    t: 'Problem-first',
    d: 'We understand the problem before designing the interface. Screens come last, not first.',
  },
  {
    n: '02',
    t: 'Senior involvement',
    d: 'Experienced design leadership stays directly involved from the first workshop to the shipped result.',
  },
  {
    n: '03',
    t: 'Product thinking',
    d: 'We consider users, business goals and technical constraints together — never in isolation.',
  },
  {
    n: '04',
    t: 'Systems thinking',
    d: 'We design experiences that scale beyond individual screens — patterns, not pages.',
  },
  {
    n: '05',
    t: 'Built to ship',
    d: 'Design is created with implementation in mind, by someone who has built what they design for twenty years.',
  },
]

/** Section 07 — Why us (dark anchor). Credible differentiators, no empty phrases. */
export default function WhyUs() {
  return (
    <section
      className="bg-[var(--bg-inverse)] px-5 py-24 text-[var(--on-dark)] md:px-10 md:py-32"
      aria-labelledby="whyus-heading"
    >
      <div className="mx-auto max-w-6xl">
        <Fade>
          <p className="eyebrow text-[var(--on-dark-faint)]">Why us</p>
          <h2
            id="whyus-heading"
            className="mt-6 max-w-3xl text-4xl font-bold !leading-[1.08] tracking-[-0.015em] md:text-6xl"
          >
            Senior thinking.{' '}
            <span className="accent-text-on-dark">Direct collaboration.</span>
          </h2>
          <p className="mt-6 max-w-xl text-base font-normal !leading-relaxed text-[var(--on-dark-dim)]">
            You work directly with the designer responsible for the work.
            Small by design, senior by default — that is the operating model,
            not a limitation.
          </p>
        </Fade>

        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[var(--on-dark-line)] bg-[var(--on-dark-line)] sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r, i) => (
            <Fade key={r.n} delay={i * 0.06} className="bg-[var(--bg-inverse)]">
              <div className="flex h-full flex-col gap-4 p-7 md:p-8">
                <span className="text-sm font-extrabold text-[var(--on-dark-faint)]">{r.n}</span>
                <h3 className="text-xl font-bold !leading-[1.3] text-[var(--on-dark)]">{r.t}</h3>
                <p className="text-sm font-normal !leading-relaxed text-[var(--on-dark-dim)]">{r.d}</p>
              </div>
            </Fade>
          ))}
          <Fade delay={0.3}>
            <Link
              to="/studio"
              className="group flex h-full flex-col justify-between gap-8 bg-[var(--bg-inverse)] p-7 transition-colors hover:bg-[rgba(240,240,236,0.05)] md:p-8"
            >
              <span className="text-sm font-extrabold text-[var(--on-dark-faint)]">06</span>
              <div>
                <span className="text-xl font-bold !leading-[1.3] text-[var(--on-dark)]">
                  The studio behind{' '}
                  <span className="accent-text-on-dark">the work</span>
                </span>
                <span className="mt-3 block text-sm font-normal text-[var(--on-dark-dim)] transition-transform duration-300 group-hover:translate-x-1.5">
                  Meet the studio <span aria-hidden>→</span>
                </span>
              </div>
            </Link>
          </Fade>
        </div>
      </div>
    </section>
  )
}
