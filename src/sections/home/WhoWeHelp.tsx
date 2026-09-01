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
          <p className="eyebrow text-[var(--paper-faint)]">Who we help</p>
          <h2
            id="whowehelp-heading"
            className="mt-6 max-w-3xl text-4xl font-bold !leading-[1.08] tracking-[-0.015em] text-[var(--ink)] md:text-6xl"
          >
            Built for teams <span className="accent-text">solving complex problems.</span>
          </h2>
          <p className="mt-6 max-w-xl text-base font-normal !leading-relaxed text-[var(--paper-dim)]">
            Not a logo wall — every category below is backed by work you can
            read in full, from problem to shipped result.
          </p>
        </Fade>

        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--line)] sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c, i) => (
            <Fade key={c.t} delay={i * 0.06} className="bg-white">
              <Link
                to={c.to}
                className="group flex h-full flex-col gap-3 p-7 transition-colors hover:bg-[var(--bg-secondary)] md:p-8"
              >
                <h3 className="text-xl font-bold !leading-[1.3] text-[var(--ink)]">{c.t}</h3>
                <p className="text-sm font-normal !leading-relaxed text-[var(--paper-dim)]">{c.d}</p>
                <span className="mt-auto pt-5 text-[12px] font-bold uppercase tracking-[0.08em] text-[var(--paper-faint)] transition-colors group-hover:text-[var(--blue)]">
                  {c.proof} <span aria-hidden>→</span>
                </span>
              </Link>
            </Fade>
          ))}
          <Fade delay={0.3} className="bg-white">
            <div className="flex h-full flex-col justify-between gap-8 p-7 md:p-8">
              <p className="text-sm font-normal !leading-relaxed text-[var(--paper-dim)]">
                Working in another sector with a genuinely hard problem? The
                approach travels — the problem matters more than the industry.
              </p>
              <Link to="/contact" className="link-tertiary">
                Tell us about it <span aria-hidden>→</span>
              </Link>
            </div>
          </Fade>
        </div>
      </div>
    </section>
  )
}
