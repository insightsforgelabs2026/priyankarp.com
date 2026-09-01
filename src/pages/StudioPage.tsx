import { useEffect } from 'react'
import { Link } from 'react-router'
import { initLenis } from '@/lib/scroll'
import Layout from '@/sections/Layout'
import PageHero from '@/sections/PageHero'
import Differentiator from '@/sections/Differentiator'
import { Fade } from '@/components/anim'

const beliefs = [
  {
    n: '01',
    t: 'Problems before screens',
    d: 'Design that starts with solutions ends as decoration. We investigate first — the business, the users, the friction — and design second.',
  },
  {
    n: '02',
    t: 'Systems, not screens',
    d: 'A product is not a stack of pages. We design the structure, the patterns and the rules, so the hundredth screen is as considered as the first.',
  },
  {
    n: '03',
    t: 'Outcomes over decoration',
    d: 'Every element earns its place. If a design decision cannot be explained in terms of the user or the business, it does not ship.',
  },
  {
    n: '04',
    t: 'Honesty by default',
    d: 'If we are not the right studio for your problem, we will say so — and where we can, point you somewhere better.',
  },
]

const model = [
  {
    t: 'One senior designer, the whole problem',
    d: 'No handoffs between strategy, UX, UI and build. Context is never lost because it never changes hands.',
  },
  {
    t: 'Fewer projects, more depth',
    d: 'A deliberately limited number of engagements at a time — every project gets senior attention, never the junior bench.',
  },
  {
    t: 'Direct collaboration',
    d: 'You work directly with the designer responsible for the work. Fast feedback loops, honest opinions, no account-manager layer.',
  },
]

/**
 * Studio — the brand is the studio. Philosophy, collaboration model and
 * capabilities first; the founder's history stays deliberately secondary.
 */
export default function StudioPage() {
  useEffect(() => {
    initLenis()
  }, [])

  return (
    <Layout>
      <PageHero
        eyebrow="The studio"
        title={
          <>
            A senior-led studio built around{' '}
            <span className="accent-text">difficult problems.</span>
          </>
        }
        lede="Complex problems. Clear experiences. An independent UX & product design studio — small by design, senior by default."
        variant="left"
      />

      {/* philosophy */}
      <section className="bg-white px-5 py-20 md:px-10 md:py-28" aria-labelledby="philosophy-heading">
        <div className="mx-auto max-w-6xl">
          <Fade>
            <p className="sec-marker text-[var(--paper-faint)]">Philosophy</p>
            <h2 id="philosophy-heading" className="mt-6 max-w-3xl text-3xl font-extrabold !leading-[1.1] tracking-[-0.02em] text-[var(--ink)] md:text-5xl">
              What the studio <span className="accent-text">believes.</span>
            </h2>
          </Fade>
          <div className="rule-list mt-14 border-b border-[var(--border)]">
            {beliefs.map((b, i) => (
              <Fade key={b.n} delay={i * 0.06}>
                <div className="flex flex-col gap-2 py-7 md:flex-row md:items-baseline md:gap-10">
                  <span className="index-num w-12 shrink-0 text-2xl text-[var(--paper-faint)] md:text-3xl">{b.n}</span>
                  <h3 className="w-72 shrink-0 text-xl font-extrabold !leading-[1.25] tracking-[-0.01em] text-[var(--ink)] md:text-2xl">{b.t}</h3>
                  <p className="max-w-xl text-sm font-normal !leading-relaxed text-[var(--paper-dim)] md:text-[15px]">{b.d}</p>
                </div>
              </Fade>
            ))}
          </div>
        </div>
      </section>

      {/* collaboration model */}
      <section className="bg-[var(--bg-inverse)] px-5 py-20 text-[var(--on-dark)] md:px-10 md:py-28" aria-labelledby="model-heading">
        <div className="mx-auto max-w-6xl">
          <Fade>
            <p className="sec-marker sec-marker-on-dark text-[var(--on-dark-faint)]">Collaboration model</p>
            <h2 id="model-heading" className="mt-6 max-w-3xl text-3xl font-extrabold !leading-[1.1] tracking-[-0.02em] md:text-5xl">
              Small by design.{' '}
              <span className="accent-text-on-dark">Senior by default.</span>
            </h2>
            <p className="mt-6 max-w-2xl text-base font-normal !leading-relaxed text-[var(--on-dark-dim)]">
              Founder-led is not a limitation here — it is the operating
              model. The person you brief is the person who designs, prototypes
              and delivers.
            </p>
          </Fade>
          <div className="rule-list-dark mt-14 border-b border-[var(--on-dark-line)]">
            {model.map((x, i) => (
              <Fade key={x.t} delay={i * 0.08}>
                <div className="flex flex-col gap-2 py-7 md:flex-row md:items-baseline md:gap-10">
                  <span className="index-num w-12 shrink-0 text-2xl text-[var(--on-dark-faint)] md:text-3xl">0{i + 1}</span>
                  <h3 className="w-72 shrink-0 text-xl font-extrabold !leading-[1.25] tracking-[-0.01em] text-[var(--on-dark)] md:text-2xl">{x.t}</h3>
                  <p className="max-w-xl text-sm font-normal !leading-relaxed text-[var(--on-dark-dim)] md:text-[15px]">
                    {x.d}
                  </p>
                </div>
              </Fade>
            ))}
          </div>
        </div>
      </section>

      {/* design + build expertise (signature interactive) */}
      <Differentiator />

      {/* the founder — deliberately secondary */}
      <section className="bg-[var(--bg-secondary)] px-5 py-20 md:px-10 md:py-28" aria-labelledby="founder-heading">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-14 md:grid-cols-12">
          <Fade className="md:col-span-5">
            <p className="eyebrow text-[var(--paper-faint)]">Behind the studio</p>
            <h2 id="founder-heading" className="mt-5 text-3xl font-bold !leading-[1.1] tracking-[-0.01em] text-[var(--ink)] md:text-5xl">
              Priyankar P
            </h2>
            <p className="mt-3 text-sm font-semibold uppercase tracking-[0.08em] text-[var(--paper-dim)]">
              Founder &amp; Principal Designer
            </p>
            <dl className="rule-list mt-10 border-b border-[var(--border)]">
              {[
                ['20', 'years across digital design'],
                ['10+', 'years UX & product design'],
                ['10+', 'years web design & front-end'],
              ].map(([v, l]) => (
                <div key={l} className="flex items-baseline gap-6 py-5">
                  <dt className="sr-only">{l}</dt>
                  <dd className="index-num w-20 shrink-0 text-3xl text-[var(--ink)]">{v}</dd>
                  <dd className="text-[13px] font-medium text-[var(--paper-dim)]">{l}</dd>
                </div>
              ))}
            </dl>
          </Fade>
          <Fade delay={0.1} className="md:col-span-6 md:col-start-7">
            <div className="space-y-6 text-base font-normal !leading-relaxed text-[var(--paper-dim)] md:text-lg">
              <p>
                The studio’s first decade was the web — designing and building
                websites when the craft meant understanding the pixel and the
                code behind it alike. The second went deep into UX and product
                design: research, flows, systems, and the discipline of making
                complex software feel obvious.
              </p>
              <p>
                This studio is where those two halves meet. Most designers can
                tell you what a screen should do; fewer can tell you how it
                will actually be built, what it costs to maintain, and where
                it breaks under real content. That combination — design
                thinking with the build in mind — is the whole point of the
                practice.
              </p>
              <p>
                On AI, plainly: the studio uses it where it speeds up
                exploration — generating variations, pressure-testing copy,
                summarising research. Every decision that shapes your product
                is made and owned by a human with twenty years of judgment,
                and every deliverable is checked by hand. You get the
                acceleration without the genericness.
              </p>
            </div>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link to="/contact" className="btn-pill justify-center">
                Start a Project <span aria-hidden>→</span>
              </Link>
              <Link to="/work" className="btn-ghost justify-center">
                See the work
              </Link>
            </div>
          </Fade>
        </div>
      </section>
    </Layout>
  )
}
