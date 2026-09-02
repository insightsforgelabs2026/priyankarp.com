import { Link } from 'react-router'
import { Fade, WordReveal } from '@/components/anim'

const facts = [
  { t: 'Senior-led', d: 'The person you talk to is the person who does the work — no account managers, no handoffs.' },
  { t: 'Problem-first', d: 'Research and definition before a single screen is drawn.' },
  { t: 'Design + build in one hand', d: 'Frontend understanding shapes every design decision.' },
  { t: 'Fewer projects, more depth', d: 'A deliberately limited number of engagements at a time.' },
]

/** Studio teaser — links to the Studio page. */
export default function StudioTeaser() {
  return (
    <section className="bg-white px-5 py-16 md:px-12 md:py-24" aria-labelledby="studio-teaser-heading">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Fade>
              <p className="rail-label text-[var(--text-muted)]">Founder</p>
            </Fade>
            <WordReveal
              as="h2"
              text="A small studio for ambitious teams and complex problems."
              className="display-sec mt-8 max-w-2xl !normal-case text-[var(--ink)]"
              stagger={0.05}
            />
            <Fade className="mt-8 max-w-xl">
              <p className="text-base font-normal !leading-relaxed text-[var(--text-secondary)] md:text-lg">
                Small by design, senior by default — the studio takes on a
                limited number of engagements so every problem gets the depth
                it deserves, and adds specialist capabilities when a project
                needs them.
              </p>
              <Link to="/about" className="btn-ghost mt-10">
                About the founder & studio <span aria-hidden>→</span>
              </Link>
            </Fade>
          </div>
          <div className="lg:col-span-5">
            <ul>
              {facts.map((f, i) => (
                <Fade as="li" key={f.t} delay={i * 0.05}>
                  <div className="ed-row py-6 pl-5 last:border-b">
                    <h3 className="text-xl font-extrabold !leading-[1.2] tracking-[-0.015em] text-[var(--ink)]">{f.t}</h3>
                    <p className="mt-2 text-sm font-normal !leading-relaxed text-[var(--text-secondary)]">
                      {f.d}
                    </p>
                  </div>
                </Fade>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
