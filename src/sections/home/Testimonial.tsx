import { Reveal } from '@/components/Reveal'

const projects = [
  { name: 'DawnPulse', desc: 'SaaS Analytics & Briefing Platform' },
  { name: 'FrameworkFirst', desc: 'Learning Management System (LMS)' },
]

/** TESTIMONIAL. Client pull-quote — large typographic statement with
 * attribution and the projects covered, on the warm off-white ground. */
export default function Testimonial() {
  return (
    <section className="px-5 py-20 md:px-10 md:py-28" aria-labelledby="testimonial-heading">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <p className="s-label" id="testimonial-heading">
            What clients say
          </p>
        </Reveal>
        <Reveal delay={100}>
          <figure className="mt-10 grid grid-cols-1 gap-10 border-t border-[var(--border-strong)] pt-10 md:grid-cols-12 md:pt-14">
            <div className="md:col-span-8">
              <blockquote>
                <p className="t-sec max-w-4xl text-[var(--ink)]">
                  “Priyankar took the time to understand our ideas and what we wanted to achieve. He helped
                  us turn those ideas into simple, user-friendly designs for both DawnPulse and
                  FrameworkFirst. He was easy to work with, listened to our requirements, and kept the focus
                  on making the platforms work well for our users.”
                </p>
              </blockquote>
              <figcaption className="mt-8 flex items-baseline gap-4">
                <span aria-hidden className="h-px w-10 self-center bg-[var(--brand)]" />
                <span>
                  <span className="block text-[15px] font-semibold text-[var(--ink)]">Ravi Akella</span>
                  <span className="t-meta mt-1 block text-[var(--text-muted)]">
                    Founder · InsightsForge Labs
                  </span>
                </span>
              </figcaption>
            </div>
            <div className="md:col-span-4 md:pt-1">
              <p className="t-meta text-[var(--text-muted)]">Projects</p>
              <ul className="mt-5 border-t border-[var(--border)]">
                {projects.map((p) => (
                  <li key={p.name} className="border-b border-[var(--border)] py-4">
                    <p className="text-[15px] font-semibold text-[var(--ink)]">{p.name}</p>
                    <p className="mt-1 text-[14px] leading-relaxed text-[var(--text-secondary)]">{p.desc}</p>
                  </li>
                ))}
              </ul>
            </div>
          </figure>
        </Reveal>
      </div>
    </section>
  )
}
