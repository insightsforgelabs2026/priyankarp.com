import { Reveal } from '@/components/Reveal'

/** TESTIMONIAL. Client pull-quote — large typographic statement with
 * attribution, on the warm off-white ground. */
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
          <figure className="mt-10 max-w-4xl border-t border-[var(--border-strong)] pt-10 md:pt-14">
            <blockquote>
              <p className="t-sec text-[var(--ink)]">
                “Priyankar understood what we were looking for and helped turn our ideas into designs that
                worked for us. He was thoughtful in his approach and paid attention to the details
                throughout the process.”
              </p>
            </blockquote>
            <figcaption className="mt-8 flex items-baseline gap-4">
              <span aria-hidden className="h-px w-10 self-center bg-[var(--brand)]" />
              <span>
                <span className="block text-[15px] font-semibold text-[var(--ink)]">Ravi Akella</span>
                <span className="t-meta mt-1 block text-[var(--text-muted)]">
                  Founder · DawnPulse.org &amp; FrameworkFirst.site
                </span>
              </span>
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  )
}
