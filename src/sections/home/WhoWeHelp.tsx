import { Link } from 'react-router'
import { Fade } from '@/components/anim'

/**
 * Section 08 — Who we help. Every category is backed by real, readable
 * experience (case study or documented practice) — no claimed industries.
 */
const categories = [
  {
    t: 'B2B SaaS',
    d: 'Data-dense products where clarity is the feature.',
    proof: 'DawnPulse — marketing analytics',
    to: '/work/dawnpulse',
  },
  {
    t: 'AI Products',
    d: 'Interfaces that make machine output trustworthy.',
    proof: 'DawnPulse — plain-language AI reporting',
    to: '/work/dawnpulse',
  },
  {
    t: 'Digital Platforms',
    d: 'Learning systems structured for real progress.',
    proof: 'Framework First — learning platform',
    to: '/work/frameworkfirst',
  },
  {
    t: 'Enterprise Products',
    d: 'Role-heavy workflows simplified end to end.',
    proof: '20 years across enterprise UX & web',
    to: '/studio',
  },
  {
    t: 'Web Experiences',
    d: 'Websites and digital experiences built to convert, not just to launch.',
    proof: 'Framework First — digital experience',
    to: '/work/frameworkfirst',
  },
]

export default function WhoWeHelp() {
  return (
    <section className="bg-white px-5 py-24 md:px-10 md:py-32" aria-labelledby="whowehelp-heading">
      <div className="mx-auto max-w-6xl">
        <Fade>
          <p className="sec-marker text-[var(--paper-faint)]">Who we help</p>
          <h2
            id="whowehelp-heading"
            className="mt-6 max-w-3xl text-4xl font-extrabold !leading-[1.08] tracking-[-0.02em] text-[var(--ink)] md:text-6xl"
          >
            Built for teams <span className="accent-text">solving complex problems.</span>
          </h2>
          <p className="mt-6 max-w-xl text-base font-normal !leading-relaxed text-[var(--paper-dim)]">
            Not a logo wall — every category below is backed by work you can
            read in full, from problem to shipped result.
          </p>
        </Fade>

        <div className="rule-list mt-14 border-b border-[var(--border)]">
          {categories.map((c, i) => (
            <Fade key={c.t} delay={i * 0.06}>
              <Link
                to={c.to}
                className="row-hover group -mx-3 flex flex-col gap-2 px-3 py-6 md:flex-row md:items-baseline md:gap-10 md:py-7"
              >
                <h3 className="w-56 shrink-0 text-xl font-extrabold !leading-[1.25] tracking-[-0.01em] text-[var(--ink)] group-hover:text-white md:text-2xl">
                  {c.t}
                </h3>
                <p className="row-hover-dim max-w-md text-sm font-normal !leading-relaxed text-[var(--paper-dim)] md:text-[15px]">
                  {c.d}
                </p>
                <span className="row-hover-dim text-[12px] font-bold uppercase tracking-[0.08em] text-[var(--paper-faint)] md:ml-auto md:text-right">
                  {c.proof} <span aria-hidden>→</span>
                </span>
              </Link>
            </Fade>
          ))}
        </div>
        <Fade delay={0.2}>
          <p className="mt-8 max-w-2xl text-sm font-normal !leading-relaxed text-[var(--paper-dim)]">
            Working in another sector with a genuinely hard problem? The
            approach travels — the problem matters more than the industry.{' '}
            <Link to="/contact" className="font-semibold text-[var(--ink)] underline underline-offset-4 transition-colors hover:text-[var(--blue-ink)]">
              Tell us about it
            </Link>
          </p>
        </Fade>
      </div>
    </section>
  )
}
