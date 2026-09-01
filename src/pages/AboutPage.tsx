import { useEffect } from 'react'
import { Link } from 'react-router'
import { initLenis } from '@/lib/scroll'
import Layout from '@/sections/Layout'
import PageHero from '@/sections/PageHero'
import Why from '@/sections/Why'
import ClientFit from '@/sections/ClientFit'
import { Fade } from '@/components/anim'

export default function AboutPage() {
  useEffect(() => {
    initLenis()
  }, [])

  return (
    <Layout>
      {/* intro */}
      <PageHero
        eyebrow="About the studio"
        title={
          <>
            20 years designing for the web{' '}
            <span className="accent-text">and digital products.</span>
          </>
        }
        lede="An independent website & UX design studio — one founder, one senior designer, two decades across design and front-end development."
        variant="left"
      />

      {/* founder */}
      <section className="bg-[var(--lav)] px-5 py-20 text-[var(--ink)] md:px-10 md:py-28">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-14 md:grid-cols-12">
          <Fade className="md:col-span-5">
            <p className="eyebrow text-[var(--lav-dim)]">The founder</p>
            <h2 className="mt-5 text-3xl font-bold !leading-[1.1] tracking-[-0.01em] md:text-5xl">
              Priyankar P
            </h2>
            <p className="mt-3 text-sm font-semibold uppercase tracking-[0.08em] text-[var(--lav-dim)]">
              Founder & Principal Designer
            </p>
            <dl className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[var(--light-line)] bg-[var(--light-line)] sm:grid-cols-3 md:grid-cols-1 lg:grid-cols-3">
              {[
                ['20', 'years across digital design'],
                ['10+', 'years UX & product design'],
                ['10+', 'years web design & front-end'],
              ].map(([v, l]) => (
                <div key={l} className="bg-[var(--lav)] px-5 py-5">
                  <dt className="sr-only">{l}</dt>
                  <dd className="text-2xl font-extrabold">{v}</dd>
                  <dd className="mt-1 text-[12px] font-medium text-[var(--lav-dim)]">{l}</dd>
                </div>
              ))}
            </dl>
          </Fade>
          <Fade delay={0.1} className="md:col-span-6 md:col-start-7">
            <div className="space-y-6 text-base font-normal !leading-relaxed text-[var(--lav-dim)] md:text-lg">
              <p>
                I started on the web side, designing and building websites
                when the craft meant understanding the pixel and the code
                behind it alike. The second decade went deep into UX and
                product design — research, flows, systems, and the discipline
                of making complex software feel obvious.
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
                I work independently by choice. You get the person you hired
                for the entire engagement — strategy, UX, UI, prototype and,
                where it helps, the front-end itself.
              </p>
              <p>
                On AI, plainly: I use it where it speeds up exploration —
                generating variations, pressure-testing copy, summarising
                research. Every decision that shapes your product is made and
                owned by a human with twenty years of judgment, and every
                deliverable is checked by hand. You get the acceleration
                without the genericness.
              </p>
            </div>
            <Link to="/contact" className="btn-pill mt-10">
              Work with me <span aria-hidden>→</span>
            </Link>
          </Fade>
        </div>
      </section>

      <Why />

      {/* how the studio works */}
      <section className="bg-[var(--navy)] px-5 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-6xl">
          <Fade>
            <p className="eyebrow text-[var(--paper-faint)]">How the studio works</p>
            <h2 className="mt-5 max-w-3xl text-3xl font-bold !leading-[1.1] tracking-[-0.01em] text-[var(--ink)] md:text-5xl">
              Small by design. Senior by default.
            </h2>
            <p className="mt-5 max-w-2xl text-sm font-normal !leading-relaxed text-[var(--paper-dim)] md:text-base">
              You work directly with the designer responsible for the work.
              Founder-led is not a limitation here — it's the operating model.
            </p>
          </Fade>
          <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--line)] md:grid-cols-3">
            {[
              {
                t: 'One designer, the whole problem',
                d: 'No handoffs between strategy, UX, UI and build. Context is never lost because it never changes hands.',
              },
              {
                t: 'Fewer projects, more depth',
                d: 'A deliberately limited number of engagements at a time — every project gets senior attention, never the junior bench.',
              },
              {
                t: 'Honest by default',
                d: 'If I’m not the right designer for your project, I’ll say so — and where I can, point you to someone better.',
              },
            ].map((x, i) => (
              <Fade key={x.t} delay={i * 0.08} className="bg-[var(--navy)]">
                <div className="h-full p-7 md:p-9">
                  <span className="text-[var(--paper-faint)] text-sm font-extrabold">0{i + 1}</span>
                  <h3 className="mt-4 text-xl font-bold !leading-[1.3] text-[var(--ink)]">{x.t}</h3>
                  <p className="mt-3 text-sm font-normal !leading-relaxed text-[var(--paper-dim)]">
                    {x.d}
                  </p>
                </div>
              </Fade>
            ))}
          </div>
        </div>
      </section>

      <ClientFit />
    </Layout>
  )
}
