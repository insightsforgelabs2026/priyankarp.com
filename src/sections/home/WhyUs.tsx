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
          <p className="sec-marker sec-marker-on-dark text-[var(--on-dark-faint)]">Why us</p>
          <h2
            id="whyus-heading"
            className="mt-6 max-w-3xl text-4xl font-extrabold !leading-[1.08] tracking-[-0.02em] md:text-6xl"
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

        <div className="rule-list-dark mt-14 border-b border-[var(--on-dark-line)]">
          {reasons.map((r, i) => (
            <Fade key={r.n} delay={i * 0.06}>
              <div className="flex flex-col gap-2 py-6 md:flex-row md:items-baseline md:gap-10 md:py-7">
                <span className="index-num w-12 shrink-0 text-2xl text-[var(--on-dark-faint)] md:text-3xl">
                  {r.n}
                </span>
                <h3 className="w-56 shrink-0 text-xl font-extrabold !leading-[1.25] tracking-[-0.01em] text-[var(--on-dark)] md:text-2xl">
                  {r.t}
                </h3>
                <p className="max-w-xl text-sm font-normal !leading-relaxed text-[var(--on-dark-dim)] md:text-[15px]">
                  {r.d}
                </p>
              </div>
            </Fade>
          ))}
        </div>
        <Fade delay={0.2}>
          <Link to="/studio" className="link-tertiary mt-10 !text-[#8f8ff8]">
            The studio behind the work <span aria-hidden>→</span>
          </Link>
        </Fade>
      </div>
    </section>
  )
}
