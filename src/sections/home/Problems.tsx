import { Link } from 'react-router'
import { Fade } from '@/components/anim'

const problems = [
  {
    n: '01',
    t: 'A powerful product has become difficult to use.',
    d: 'Features have accumulated, but the experience has become harder to understand.',
  },
  {
    n: '02',
    t: 'A new product needs structure.',
    d: 'The idea is clear, but the product experience still needs a strong foundation.',
  },
  {
    n: '03',
    t: 'The workflow is too complicated.',
    d: 'Too many steps, decisions or states are slowing users down.',
  },
  {
    n: '04',
    t: 'The interface has become inconsistent.',
    d: 'Different parts of the product no longer feel like one system.',
  },
  {
    n: '05',
    t: 'The website isn’t doing its job.',
    d: 'The value is unclear, the experience is confusing, or visitors aren’t taking the next step.',
  },
]

/**
 * 03 — Problems we solve. Direct client language, concise rows.
 * Supporting line always visible (no hover dependency).
 */
export default function Problems() {
  return (
    <section className="bg-white px-5 py-16 md:px-12 md:py-20" aria-labelledby="problems-heading">
      <div className="mx-auto max-w-[1400px]">
        <Fade>
          <p className="rail-label text-[var(--text-muted)]" id="problems-heading">
            Problems we solve
          </p>
        </Fade>

        <div className="mt-10">
          {problems.map((p, i) => (
            <Fade key={p.n} delay={i * 0.04}>
              <div className="grid grid-cols-1 gap-2 border-t border-[var(--line)] py-6 last:border-b md:grid-cols-12 md:items-baseline md:gap-10 md:py-7">
                <span className="index-num text-xl text-[var(--brand)] md:col-span-1">
                  {p.n}
                </span>
                <h3 className="text-xl font-bold !leading-[1.25] tracking-[-0.01em] text-[var(--ink)] md:col-span-6 md:text-2xl">
                  {p.t}
                </h3>
                <p className="text-sm font-normal !leading-relaxed text-[var(--text-secondary)] md:col-span-5 md:text-base">
                  {p.d}
                </p>
              </div>
            </Fade>
          ))}
        </div>

        <Fade delay={0.1} className="mt-8">
          <p className="text-sm font-normal !leading-relaxed text-[var(--text-secondary)]">
            Something else entirely?{' '}
            <Link to="/contact" className="font-semibold text-[var(--ink)] underline underline-offset-4 transition-colors hover:text-[var(--brand)]">
              Tell us what you’re trying to solve
            </Link>{' '}
            — if we’re not the right studio for it, we’ll say so.
          </p>
        </Fade>
      </div>
    </section>
  )
}
