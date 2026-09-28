import { Reveal } from '@/components/Reveal'
import Timeline from '@/sections/home/Timeline'

const facts = [
  { n: '01', v: '20+', l: 'Years across design, digital and front-end development' },
  { n: '02', v: '10+', l: 'Years focused on UX and product design for complex software' },
  { n: '03', v: '01', l: 'Senior designer on every engagement — the person you talk to does the work' },
  { n: '04', v: 'End-to-end', l: 'Research, UX, UI, visual design and front-end implementation support' },
]

/** 02 — CREDIBILITY. Factual, dark band, editorial grid. */
export default function Credibility() {
  return (
    <section className="bg-[var(--bg-dark)] px-5 py-16 text-[var(--on-dark)] md:px-10 md:py-24" aria-labelledby="cred-heading">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <p className="s-label s-label-on-dark"><span className="n">02</span> Credibility</p>
        </Reveal>
        <div className="mt-10 grid grid-cols-1 gap-12 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <h2 id="cred-heading" className="t-sec">
              Senior product design, personally delivered.
            </h2>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-[var(--on-dark-dim)]">
              No account layer, no hand-offs, no junior bench. Two decades of design and digital work, applied directly to your product.
            </p>
          </Reveal>
          <div className="md:col-span-7">
            <ol className="grid grid-cols-1 gap-px border border-[var(--on-dark-line)] bg-[var(--on-dark-line)] sm:grid-cols-2">
              {facts.map((f, i) => (
                <Reveal as="li" key={f.n} delay={i * 70} className="bg-[var(--bg-dark)] p-7 md:p-8">
                  <p className="t-sub text-[var(--brand-on-dark)]">{f.v}</p>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--on-dark-dim)]">{f.l}</p>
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
