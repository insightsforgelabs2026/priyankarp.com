import { Reveal } from '@/components/Reveal'

const projects = [
  { name: 'DawnPulse', desc: 'SaaS Analytics & Briefing Platform' },
  { name: 'FrameworkFirst', desc: 'Learning Management System (LMS)' },
]

/** TESTIMONIAL. Client pull-quote on a deep-navy panel with soft cobalt
 * light — a calm, premium pause between the light sections. Same quote,
 * same attribution, no invented content. */
export default function Testimonial() {
  return (
    <section className="px-5 py-16 md:px-10 md:py-24" aria-labelledby="testimonial-heading">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <p className="s-label" id="testimonial-heading">
            What clients say
          </p>
        </Reveal>
        <Reveal delay={100}>
          <figure className="relative mt-10 overflow-hidden rounded-[var(--r-section)] bg-[var(--bg-dark)] px-6 py-10 md:mt-12 md:px-14 md:py-16">
            {/* ambient cobalt light, echoing the hero */}
            <div
              aria-hidden
              className="pointer-events-none absolute -right-32 -top-32 h-[420px] w-[420px] rounded-full"
              style={{ background: 'radial-gradient(closest-side, rgba(23,23,232,0.18), transparent)' }}
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-40 -left-24 h-[380px] w-[380px] rounded-full"
              style={{ background: 'radial-gradient(closest-side, rgba(23,23,232,0.10), transparent)' }}
            />
            {/* oversized quote mark */}
            <span
              aria-hidden
              className="pointer-events-none absolute -top-6 left-4 select-none text-[120px] font-extrabold leading-none text-[rgba(139,139,255,0.22)] md:left-10 md:text-[160px]"
            >
              &ldquo;
            </span>

            <div className="relative grid grid-cols-1 gap-10 md:grid-cols-12">
              <div className="md:col-span-8">
                <blockquote>
                  <p className="max-w-3xl text-[22px] font-semibold leading-[1.45] tracking-[-0.01em] text-[var(--on-dark)] md:text-[27px] md:leading-[1.4]">
                    Priyankar took the time to understand our ideas and what we wanted to achieve. He
                    helped us turn those ideas into simple, user-friendly designs for both DawnPulse
                    and FrameworkFirst. He was easy to work with, listened to our requirements, and
                    kept the focus on making the platforms work well for our users.
                  </p>
                </blockquote>
                <figcaption className="mt-9 flex items-center gap-4">
                  <span
                    aria-hidden
                    className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--brand)] text-[13px] font-extrabold text-white"
                  >
                    RA
                  </span>
                  <span>
                    <span className="block text-[15px] font-semibold text-[var(--on-dark)]">Ravi Akella</span>
                    <span className="t-meta mt-1 block text-[var(--on-dark-dim)]">
                      Founder · InsightsForge Labs
                    </span>
                  </span>
                </figcaption>
              </div>

              <div className="border-t border-[var(--on-dark-line)] pt-8 md:col-span-4 md:border-l md:border-t-0 md:pl-10 md:pt-1">
                <p className="t-meta text-[#aab0ff]">Projects designed together</p>
                <ul className="mt-5 space-y-5">
                  {projects.map((p) => (
                    <li key={p.name} className="flex items-start gap-3">
                      <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8b8bff]" />
                      <span>
                        <span className="block text-[15px] font-semibold text-[var(--on-dark)]">{p.name}</span>
                        <span className="mt-1 block text-[13px] leading-relaxed text-[var(--on-dark-dim)]">
                          {p.desc}
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </figure>
        </Reveal>
      </div>
    </section>
  )
}
