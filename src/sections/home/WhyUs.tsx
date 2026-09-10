import { Link } from 'react-router'
import { Fade, WordReveal } from '@/components/anim'

const reasons = [
  {
    n: '01',
    t: 'Senior involvement',
    d: 'The work is led directly by an experienced designer from the first conversation through delivery.',
  },
  {
    n: '02',
    t: 'Product thinking',
    d: 'Design decisions start with the product problem, not the screen.',
  },
  {
    n: '03',
    t: 'Systems thinking',
    d: 'We create patterns and systems that remain useful as products grow.',
  },
  {
    n: '04',
    t: 'Built to ship',
    d: 'Front-end experience keeps design grounded in real implementation constraints.',
  },
]

/** Why the studio — four reasons, plain language (final audit §18). */
export default function WhyUs() {
  return (
    <section
      className="bg-[var(--bg-inverse)] px-5 py-16 text-[var(--on-dark)] md:px-12 md:py-24"
      aria-labelledby="whyus-heading"
    >
      <div className="mx-auto max-w-[1400px]">
        <Fade>
          <p className="rail-label rail-label-on-dark text-[var(--on-dark-faint)]">Why the studio</p>
        </Fade>
        <WordReveal
          as="h2"
          text="Design decisions start with the product problem."
          className="display-sec mt-8 max-w-4xl !normal-case text-[var(--on-dark)]"
          stagger={0.05}
        />

        <div className="mt-12 border-b border-[var(--on-dark-line)] md:mt-16">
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

        <Fade delay={0.1}>
          <p className="mt-10 max-w-2xl text-base font-normal !leading-relaxed text-[var(--on-dark-dim)]">
            20+ years across design, digital and front-end development, with
            10+ years focused on UX and product design.
          </p>
          <Link to="/about" className="u-link mt-6 inline-block text-base font-bold text-[var(--on-dark)]">
            About the studio <span aria-hidden className="text-[var(--lime)]">→</span>
          </Link>
        </Fade>
      </div>
    </section>
  )
}
