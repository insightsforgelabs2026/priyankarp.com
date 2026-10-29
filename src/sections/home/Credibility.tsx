import { Reveal } from '@/components/Reveal'
import Timeline from '@/sections/home/Timeline'

const facts = [
  { v: '20+', l: 'Years across design, digital and front-end development' },
  { v: '10+', l: 'Years focused on UX and product design for complex software' },
  { v: '01', l: 'Senior designer on every engagement — the person you talk to does the work' },
  { v: 'End-to-end', l: 'Research, UX, UI, visual design and front-end implementation support' },
]

/** CREDIBILITY. Fact table on navy — oversized display figures with quiet
 * labels, plus the principal-led trust message. */
export default function Credibility() {
  return (
    <section className="bg-[var(--bg-dark)] px-5 py-16 text-[var(--on-dark)] md:px-10 md:py-24" aria-labelledby="cred-heading">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <p className="s-label s-label-on-dark">Experience</p>
        </Reveal>
        <div className="mt-10 grid grid-cols-1 gap-12 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <h2 id="cred-heading" className="t-sec">
              20+ years of solving different kinds of digital problems.
            </h2>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-[var(--on-dark-dim)]">
              More than two decades across digital and design, with 10+ years focused on UX and product
              design for complex software — enterprise systems, SaaS and AI products included.
            </p>
            <p className="mt-8 max-w-md border-l-2 border-[var(--brand-on-dark)] pl-5 text-[15px] leading-relaxed text-[var(--on-dark)]">
              Direct principal access — senior strategy and execution on every project, with zero junior
              handoffs. Delivered with clean Figma design systems and, where the scope includes it,
              production-ready front-end code.
            </p>
          </Reveal>
          <div className="md:col-span-7">
            <ol className="border-t border-[var(--on-dark-line)]">
              {facts.map((f, i) => (
                <Reveal
                  as="li"
                  key={f.v}
                  delay={i * 70}
                  className="grid grid-cols-1 gap-1 border-b border-[var(--on-dark-line)] py-6 sm:grid-cols-[11rem_1fr] sm:items-baseline sm:gap-8"
                >
                  <p className="t-sub text-[var(--brand-on-dark)]">{f.v}</p>
                  <p className="text-[15px] leading-relaxed text-[var(--on-dark-dim)]">{f.l}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
        <Reveal delay={120}>
          <Timeline />
        </Reveal>
      </div>
    </section>
  )
}
