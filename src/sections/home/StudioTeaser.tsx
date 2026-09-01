import { Link } from 'react-router'
import { Fade } from '@/components/anim'

const facts = [
  { t: 'Senior-led', d: '20 years across UX, product design and front-end development.' },
  { t: 'Problem-first', d: 'Research and definition before a single screen is drawn.' },
  { t: 'Design + build in one hand', d: 'Front-end understanding shapes every design decision.' },
  { t: 'Fewer projects, more depth', d: 'A deliberately limited number of engagements at a time.' },
]

/** Section 10 — Studio teaser: the brand is the studio, personal history stays secondary. */
export default function StudioTeaser() {
  return (
    <section className="bg-white px-5 py-24 md:px-10 md:py-32" aria-labelledby="studio-teaser-heading">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-14 lg:grid-cols-12">
        <Fade className="lg:col-span-7">
          <p className="sec-marker text-[var(--paper-faint)]">The studio</p>
          <h2
            id="studio-teaser-heading"
            className="mt-6 text-4xl font-bold !leading-[1.1] tracking-[-0.015em] text-[var(--ink)] md:text-5xl"
          >
            A senior-led design studio for{' '}
            <span className="accent-text">complex digital experiences.</span>
          </h2>
          <p className="mt-7 max-w-xl text-base font-normal !leading-relaxed text-[var(--paper-dim)] md:text-lg">
            Small by design. Senior by default. You work directly with the
            designer responsible for the work — no account managers, no
            handoffs, no junior bench. The studio takes on a limited number of
            engagements so every problem gets the depth it deserves.
          </p>
          <Link to="/studio" className="btn-ghost mt-9">
            About the studio <span aria-hidden>→</span>
          </Link>
        </Fade>
        <div className="lg:col-span-5">
          <ul className="space-y-0">
            {facts.map((f, i) => (
              <Fade as="li" key={f.t} delay={i * 0.06}>
                <div className="border-t border-[var(--line)] py-6 last:border-b">
                  <h3 className="text-lg font-bold !leading-[1.35] text-[var(--ink)]">{f.t}</h3>
                  <p className="mt-1.5 text-sm font-normal !leading-relaxed text-[var(--paper-dim)]">
                    {f.d}
                  </p>
                </div>
              </Fade>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
