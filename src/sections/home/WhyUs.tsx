import { Link } from 'react-router'
import { Fade, WordReveal } from '@/components/anim'

const reasons = [
  { n: '01', t: 'Problem-first', d: 'We understand the problem before designing the interface. Screens come last, not first.' },
  { n: '02', t: 'Senior involvement', d: 'Experienced design leadership stays directly involved from the first workshop to the shipped result.' },
  { n: '03', t: 'Breadth without drift', d: 'Brand, digital, product, AI and creative from one hand — coherent because one mind holds the whole picture.' },
  { n: '04', t: 'Systems thinking', d: 'We design experiences that scale beyond individual screens — patterns, not pages.' },
  { n: '05', t: 'Built to ship', d: 'Design is created with implementation in mind, by someone who has built what they design for twenty years.' },
]

/** Why the studio — credible differentiators, no empty phrases. */
export default function WhyUs() {
  return (
    <section
      className="bg-[var(--bg-inverse)] px-5 py-24 text-[var(--on-dark)] md:px-12 md:py-36"
      aria-labelledby="whyus-heading"
    >
      <div className="mx-auto max-w-[1400px]">
        <Fade>
          <p className="rail-label rail-label-on-dark text-[var(--on-dark-faint)]">Why the studio</p>
        </Fade>
        <WordReveal
          as="h2"
          text="Senior thinking. Direct collaboration. One accountable hand."
          className="display-sec mt-8 max-w-4xl !normal-case text-[var(--on-dark)]"
          stagger={0.05}
        />

        <div className="mt-16 border-b border-[var(--on-dark-line)] md:mt-20">
          {reasons.map((r, i) => (
            <Fade key={r.n} delay={i * 0.05}>
              <div className="ed-row ed-row-dark flex flex-col gap-2 py-6 md:flex-row md:items-baseline md:gap-10 md:py-7">
                <span className="index-num w-12 shrink-0 text-2xl text-[var(--on-dark-faint)] md:text-3xl">
                  {r.n}
                </span>
                <h3 className="w-64 shrink-0 text-xl font-extrabold !leading-[1.25] tracking-[-0.01em] text-[var(--on-dark)] md:text-2xl">
                  {r.t}
                </h3>
                <p className="max-w-xl text-sm font-normal !leading-relaxed text-[var(--on-dark-dim)] md:text-[15px]">
                  {r.d}
                </p>
              </div>
            </Fade>
          ))}
        </div>
        {/* the studio, in three sentences — independence as the advantage */}
        <Fade delay={0.1}>
          <div className="mt-16 grid grid-cols-1 gap-10 border border-[var(--on-dark-line)] p-8 md:grid-cols-12 md:p-12">
            <p className="rail-label rail-label-on-dark text-[var(--on-dark-faint)] md:col-span-3">
              The studio
            </p>
            <div className="md:col-span-9">
              <p className="max-w-2xl text-lg font-normal !leading-relaxed text-[var(--on-dark-dim)] md:text-xl">
                Priyankar P is an independent design studio — deliberately. One
                senior designer holds the whole problem: the strategy, the
                brand, the interface and the build. No account layers, no
                handoffs. Decisions happen in the room, the work gets full
                attention, and nothing is lost between the brief and the build.
              </p>
            </div>
          </div>
        </Fade>

        <Fade delay={0.15}>
          <p className="mt-12 max-w-xl border-l-2 border-[var(--lime)] pl-5 text-base font-medium !leading-relaxed text-[var(--on-dark)]">
            Every engagement is led personally by Priyankar P — the person you
            brief is the person who designs and ships the work.
          </p>
          <Link to="/approach" className="u-link mt-8 inline-block text-base font-bold text-[var(--on-dark)]">
            See how engagements run <span aria-hidden className="text-[var(--lime)]">→</span>
          </Link>
        </Fade>
      </div>
    </section>
  )
}
