import { Link } from 'react-router'
import { Fade } from '@/components/anim'

const goodFit = [
  {
    title: 'Founders & product teams',
    desc: "You're building a website or digital product and want one senior designer to own it end to end — strategy through shipped UI, no handoffs.",
  },
  {
    title: 'Complex, serious products',
    desc: 'SaaS, AI tools, analytics, B2B platforms — products where clarity is the feature and careless UX is a business risk.',
  },
  {
    title: 'Teams that value directness',
    desc: 'You want to work with the person doing the work. Fast feedback loops, honest opinions, no account-manager layer.',
  },
]

const notFit = [
  'You need the cheapest possible option — this is senior, hands-on work.',
  'You want a large agency with a big team and layered approvals.',
  'You want a fixed idea executed without questions — I push back, respectfully, when it makes the product better.',
]

export default function ClientFit() {
  return (
    <section
      className="bg-[var(--lav)] px-5 py-24 text-[var(--ink)] md:px-10 md:py-32"
      aria-labelledby="fit-heading"
    >
      <div className="mx-auto max-w-6xl">
        <Fade>
          <p className="eyebrow text-[var(--lav-dim)]">Who this is for</p>
          <h2
            id="fit-heading"
            className="mt-5 max-w-3xl text-4xl font-bold !leading-[1.12] tracking-[-0.015em] md:text-6xl"
          >
            For teams building something worth using.
          </h2>
        </Fade>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {goodFit.map((g, i) => (
            <Fade key={g.title} delay={i * 0.08}>
              <div className="h-full rounded-2xl border border-[var(--light-line)] bg-white/70 p-7 md:p-8">
                <span className="text-[var(--lav-dim)] text-sm font-extrabold">
                  0{i + 1}
                </span>
                <h3 className="mt-4 text-xl font-bold !leading-[1.3] tracking-[-0.01em]">
                  {g.title}
                </h3>
                <p className="mt-3 text-sm font-normal !leading-relaxed text-[var(--lav-dim)]">
                  {g.desc}
                </p>
              </div>
            </Fade>
          ))}
        </div>

        <Fade delay={0.15}>
          <div className="mt-6 rounded-2xl border border-[var(--light-line)] p-7 md:p-8">
            <h3 className="text-lg font-bold !leading-[1.35] tracking-[-0.01em]">
              Honestly — this is probably not the right fit if:
            </h3>
            <ul className="mt-4 space-y-3">
              {notFit.map((n) => (
                <li
                  key={n}
                  className="flex items-start gap-3 text-sm font-normal !leading-relaxed text-[var(--lav-dim)]"
                >
                  <span className="accent-text-light mt-0.5 font-bold" aria-hidden>
                    —
                  </span>
                  {n}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm font-normal !leading-relaxed text-[var(--lav-dim)]">
              Not sure?{' '}
              <Link
                to="/contact"
                className="accent-text-light font-semibold underline underline-offset-4"
              >
                Ask anyway
              </Link>{' '}
              — if I'm not the right designer for it, I'll say so.
            </p>
          </div>
        </Fade>
      </div>
    </section>
  )
}
