import { Link } from 'react-router'
import Layout from '@/sections/Layout'
import { Fade, WordReveal } from '@/components/anim'

const principles = [
  {
    t: 'Complexity belongs in the design, not with the user',
    d: 'Products can be complicated. The experience doesn’t have to be. Good design absorbs unnecessary complexity through structure, defaults and clear decisions.',
  },
  {
    t: 'Start with the problem, not the screen',
    d: 'Strong interfaces come from clear decisions about users, workflows and product goals.',
  },
  {
    t: 'Design has to survive implementation',
    d: 'A design is only useful if it can be built, tested and maintained. Front-end experience keeps the work grounded in real constraints.',
  },
]

const how = [
  ['Understand', 'The product, users, business goals and constraints, before any screen is drawn.'],
  ['Define', 'The real problem, stated plainly enough to build against.'],
  ['Design', 'Flows, interactions, interfaces and the system behind them.'],
  ['Validate', 'Prototype, test, refine, before anyone commits to build.'],
  ['Ship', 'Production-ready design and documentation, with implementation support when included.'],
]

const fit = [
  'A SaaS or B2B product that has grown powerful and hard to use',
  'A startup turning a complex idea into a first product people understand',
  'An enterprise platform whose workflows have outgrown their interface',
  'A leadership team that wants design and front-end from one accountable source',
]

/** About — integrated banner hero, experience, principles, how it works, fit. */
export default function AboutPage() {
  return (
    <Layout>
      {/* Banner — one integrated composition: type + brand visual, not a photo under a heading */}
      <section aria-labelledby="about-heading">
        <div>
          <div className="relative min-h-[calc(100svh-68px)] overflow-hidden md:min-h-[calc(100svh-76px)] bg-[var(--bg-inverse)]">
            {/* brand visual — giant letterform, gradient-masked, blended into the panel */}
            <div aria-hidden className="pointer-events-none absolute inset-0">
              <span
                className="absolute -right-10 top-1/2 hidden -translate-y-1/2 select-none text-[26rem] font-extrabold leading-none text-[var(--brand)] opacity-[0.22] md:block lg:-right-4 lg:text-[34rem]"
                style={{ fontFamily: "'Sora', sans-serif" }}
              >
                P
              </span>
              <span className="absolute inset-0 bg-gradient-to-r from-[var(--bg-inverse)] via-[var(--bg-inverse)]/78 to-transparent" />
              <span className="absolute bottom-0 left-0 h-1 w-40 bg-[var(--brand)]" />
            </div>

            <div className="relative flex min-h-[calc(100svh-68px)] flex-col md:min-h-[calc(100svh-76px)] justify-center px-6 py-16 md:px-14 md:py-24">
              <Fade>
                <p className="rail-label rail-label-on-dark text-[var(--on-dark-faint)]">
                  About the studio
                </p>
              </Fade>
              <WordReveal
                as="h1"
                text="Independent by design."
                className="display-page mt-8 max-w-3xl !normal-case text-[var(--on-dark)]"
                stagger={0.05}
              />
              <Fade delay={0.1}>
                <p className="mt-7 max-w-xl text-lg font-normal !leading-relaxed text-[var(--on-dark-dim)] md:text-xl">
                  Product design led directly by Priyankar P, combining UX, UI,
                  visual design and front-end experience.
                </p>
              </Fade>
            </div>
          </div>
        </div>
      </section>

      {/* statement + experience */}
      <section className="px-5 py-16 md:px-12 md:py-20" aria-labelledby="about-statement">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-10 md:grid-cols-12">
          <Fade className="md:col-span-8">
            <h2 id="about-statement" className="sr-only">The studio</h2>
            <p className="max-w-2xl text-xl font-normal !leading-relaxed text-[var(--ink)] md:text-2xl">
              Priyankar P is an independent product design studio led directly
              by its founder. The work combines product thinking, UX, UI,
              visual design and front-end experience, keeping decisions
              connected from the problem through to the final interface.
            </p>
          </Fade>
          <Fade delay={0.1} className="md:col-span-4">
            <div className="border-l-2 border-[var(--brand)] pl-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--text-muted)]">
                Experience
              </p>
              <p className="mt-3 text-base font-medium !leading-relaxed text-[var(--text-secondary)]">
                20+ years across design, digital and front-end development,
                with 10+ years focused on UX and product design.
              </p>
            </div>
          </Fade>
        </div>
      </section>

      {/* principles */}
      <section className="border-t border-[var(--border)] bg-white px-5 py-16 md:px-12 md:py-20" aria-labelledby="principles-heading">
        <div className="mx-auto max-w-[1400px]">
          <Fade>
            <p className="rail-label text-[var(--text-muted)]">Principles</p>
            <h2 id="principles-heading" className="sr-only">
              Three principles the studio works by
            </h2>
          </Fade>
          <div className="mt-10 grid grid-cols-1 gap-px border border-[var(--border)] bg-[var(--border)] md:grid-cols-3">
            {principles.map((b, i) => (
              <Fade key={b.t} delay={i * 0.06} className="bg-white">
                <div className="flex h-full flex-col p-8 md:p-10">
                  <span className="index-num text-xl text-[var(--brand)]">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="mt-4 text-xl font-bold !leading-[1.25] tracking-[-0.01em] text-[var(--ink)]">
                    {b.t}
                  </h3>
                  <p className="mt-3 text-sm font-normal !leading-relaxed text-[var(--text-secondary)]">
                    {b.d}
                  </p>
                </div>
              </Fade>
            ))}
          </div>
        </div>
      </section>

      {/* how it works */}
      <section className="border-t border-[var(--border)] bg-[var(--bg-primary)] px-5 py-16 md:px-12 md:py-20" aria-labelledby="how-heading">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 md:grid-cols-12">
          <Fade className="md:col-span-4">
            <p className="rail-label text-[var(--text-muted)]">How it works</p>
            <h2 id="how-heading" className="mt-8 text-3xl font-bold !leading-[1.1] tracking-[-0.02em] text-[var(--ink)] md:text-4xl">
              Understand. Define. Design. Validate. Ship.
            </h2>
            <Link to="/approach" className="u-link mt-8 inline-block text-sm font-semibold text-[var(--brand)]">
              The approach in detail →
            </Link>
          </Fade>
          <Fade delay={0.1} className="md:col-span-8">
            <ol className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
              {how.map(([t, d], i) => (
                <li key={t} className="flex items-baseline gap-6 py-5">
                  <span className="index-num w-10 shrink-0 text-lg text-[var(--text-muted)]">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="w-28 shrink-0 text-base font-bold text-[var(--ink)]">{t}</span>
                  <span className="text-sm font-normal !leading-relaxed text-[var(--text-secondary)]">{d}</span>
                </li>
              ))}
            </ol>
          </Fade>
        </div>
      </section>

      {/* fit + CTA */}
      <section className="border-t border-[var(--border)] bg-white px-5 py-16 md:px-12 md:py-20" aria-labelledby="fit-heading">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 md:grid-cols-12">
          <Fade className="md:col-span-5">
            <p className="rail-label text-[var(--text-muted)]">Good fit</p>
            <h2 id="fit-heading" className="mt-8 text-3xl font-bold !leading-[1.1] tracking-[-0.02em] text-[var(--ink)] md:text-4xl">
              The work goes best when…
            </h2>
          </Fade>
          <Fade delay={0.1} className="md:col-span-7">
            <ul className="space-y-5">
              {fit.map((f) => (
                <li key={f} className="flex gap-4 border-t border-[var(--border)] pt-5 text-base font-medium !leading-relaxed text-[var(--ink)]">
                  <span aria-hidden className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-[var(--brand)]" />
                  {f}
                </li>
              ))}
            </ul>
            <div className="mt-12 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link to="/contact" className="btn-pill justify-center">
                Start a project <span aria-hidden>→</span>
              </Link>
              <Link to="/work" className="btn-ghost justify-center">
                View work <span aria-hidden>→</span>
              </Link>
            </div>
          </Fade>
        </div>
      </section>
    </Layout>
  )
}
