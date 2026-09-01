import { Link } from 'react-router'
import { Fade } from '@/components/anim'

const points = [
  {
    n: '01',
    t: 'Explainable by default',
    d: 'AI output is designed so users can see what changed, why it matters and where it came from. No black-box numbers on a screen, ever.',
  },
  {
    n: '02',
    t: 'Readable in seconds, not sessions',
    d: 'Dashboards and reports restructured from charts-first to answer-first. The insight leads; the data supports it on demand.',
  },
  {
    n: '03',
    t: 'Calm instead of clever',
    d: 'Predictive tools and plain-language summaries that respect the operator\u2019s attention — designed for trust at first glance, not feature tours.',
  },
]

export default function UxAi() {
  return (
    <section className="border-t border-[var(--line)] bg-[var(--bg-secondary)] px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <Fade className="md:col-span-5">
            <p className="eyebrow text-[var(--paper-faint)]">Special focus</p>
            <h2 className="mt-5 text-4xl font-bold !leading-[1.1] tracking-[-0.015em] text-[var(--ink)] md:text-5xl">
              UX for AI products —{' '}
              <span className="accent-text">making machine output trustworthy.</span>
            </h2>
            <p className="mt-6 max-w-md text-base font-normal !leading-relaxed text-[var(--paper-dim)]">
              AI changes what an interface owes its user. It has to respond to
              behaviour, anticipate needs and — hardest of all — earn trust in
              output no human wrote. That calls for adaptive, explainable
              experiences: people should feel confident acting on what the
              system tells them.
            </p>
            <p className="mt-4 max-w-md text-base font-normal !leading-relaxed text-[var(--paper-dim)]">
              This is the exact discipline behind{' '}
              <Link
                to="/work/dawnpulse"
                className="font-semibold text-[var(--blue)] underline-offset-4 hover:underline"
              >
                DawnPulse
              </Link>
              {' '}— the studio's own AI analytics product, designed end to end
              on these principles.
            </p>
          </Fade>
          <div className="md:col-span-6 md:col-start-7">
            {points.map((p, i) => (
              <Fade key={p.n} delay={i * 0.08}>
                <div className={`flex gap-6 py-7 ${i > 0 ? 'border-t border-[var(--line)]' : ''} ${i === 0 ? 'pt-0 md:pt-2' : ''}`}>
                  <span className="text-[12px] font-extrabold text-[var(--paper-faint)]">{p.n}</span>
                  <div>
                    <h3 className="text-xl font-bold !leading-[1.3] text-[var(--ink)]">{p.t}</h3>
                    <p className="mt-2 text-sm font-normal !leading-relaxed text-[var(--paper-dim)]">
                      {p.d}
                    </p>
                  </div>
                </div>
              </Fade>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
