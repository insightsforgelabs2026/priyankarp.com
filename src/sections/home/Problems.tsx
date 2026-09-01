import { Link } from 'react-router'
import { Fade } from '@/components/anim'

const problems = [
  {
    n: '01',
    t: 'Product is difficult to use',
    d: 'We identify friction and simplify critical user journeys.',
  },
  {
    n: '02',
    t: 'Product has become too complex',
    d: 'We simplify workflows, navigation and information architecture.',
  },
  {
    n: '03',
    t: 'Building a new product',
    d: 'We turn product ideas into usable, testable experiences.',
  },
  {
    n: '04',
    t: 'Interface is inconsistent',
    d: 'We create scalable UI foundations and design systems.',
  },
  {
    n: '05',
    t: 'Website isn’t working',
    d: 'We rethink the digital experience around users and business goals.',
  },
]

/**
 * Section 03 — problem-led entry points. Large typographic rows, not cards:
 * hover expands the supporting line and slides the arrow in (always visible
 * on touch). Each row routes to the matching capability.
 */
export default function Problems() {
  return (
    <section className="bg-white px-5 py-24 md:px-10 md:py-32" aria-labelledby="problems-heading">
      <div className="mx-auto max-w-6xl">
        <Fade>
          <p className="eyebrow text-[var(--paper-faint)]">Problems we solve</p>
          <h2
            id="problems-heading"
            className="mt-6 max-w-3xl text-4xl font-bold !leading-[1.08] tracking-[-0.015em] text-[var(--ink)] md:text-6xl"
          >
            What are you <span className="accent-text">trying to solve?</span>
          </h2>
        </Fade>

        <div className="mt-14">
          {problems.map((p, i) => (
            <Fade key={p.n} delay={i * 0.04}>
              <Link
                to="/services"
                className="group block border-t border-[var(--line)] py-7 transition-colors last:border-b hover:bg-[var(--bg-secondary)] md:py-8"
                aria-label={`${p.t} — ${p.d}`}
              >
                <div className="flex items-baseline gap-5 px-2 md:gap-10 md:px-4">
                  <span className="shrink-0 text-sm font-extrabold text-[var(--paper-faint)] transition-colors group-hover:text-[var(--blue)]">
                    {p.n}
                  </span>
                  <span className="flex-1">
                    <span className="block text-2xl font-bold !leading-[1.2] tracking-[-0.01em] text-[var(--ink)] transition-colors group-hover:text-[var(--blue-ink)] md:text-4xl">
                      {p.t}
                    </span>
                    <span className="grid grid-rows-[1fr] transition-[grid-template-rows] duration-500 ease-out md:grid-rows-[0fr] md:group-hover:grid-rows-[1fr]">
                      <span className="overflow-hidden">
                        <span className="block pt-3 text-sm font-normal !leading-relaxed text-[var(--paper-dim)] md:text-base">
                          {p.d}
                        </span>
                      </span>
                    </span>
                  </span>
                  <span
                    aria-hidden
                    className="hidden shrink-0 text-2xl text-[var(--blue)] opacity-0 transition-all duration-300 group-hover:translate-x-1.5 group-hover:opacity-100 md:block"
                  >
                    →
                  </span>
                </div>
              </Link>
            </Fade>
          ))}
        </div>

        <Fade delay={0.1} className="mt-10">
          <p className="text-sm font-normal !leading-relaxed text-[var(--paper-dim)]">
            Something else entirely?{' '}
            <Link to="/contact" className="font-semibold text-[var(--ink)] underline underline-offset-4 transition-colors hover:text-[var(--blue-ink)]">
              Tell us what you’re trying to solve
            </Link>{' '}
            — if we’re not the right studio for it, we’ll say so.
          </p>
        </Fade>
      </div>
    </section>
  )
}
