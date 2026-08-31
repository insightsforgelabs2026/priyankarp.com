import { Fade } from '@/components/anim'

const chain = ['Strategy', 'UX', 'UI', 'Prototype', 'Build']

export default function Differentiator() {
  return (
    <section className="bg-[var(--lav)] px-5 py-24 text-[var(--ink)] md:px-10 md:py-32">
      <div className="mx-auto max-w-6xl">
        <Fade>
          <p className="eyebrow text-[var(--lav-dim)]">The differentiator</p>
          <h2 className="mt-5 max-w-3xl text-4xl font-bold leading-[1.12] tracking-[-0.015em] md:text-6xl">
            Design thinking with implementation in mind.
          </h2>
          <p className="mt-7 max-w-2xl text-base font-normal leading-relaxed text-[var(--lav-dim)] md:text-lg">
            Most designers hand off and hope. This practice spans UX, visual
            design and front-end development — so every decision is made
            knowing how it will actually be built, and the shipped product
            matches the design intent.
          </p>
        </Fade>
        <Fade delay={0.12}>
          <ol className="mt-14 flex flex-col gap-3 sm:flex-row sm:items-stretch sm:gap-0">
            {chain.map((c, i) => (
              <li key={c} className="flex flex-1 items-center gap-3 sm:gap-0">
                <span
                  className={`flex flex-1 items-center justify-center rounded-xl border px-4 py-5 text-sm font-bold tracking-wide ${
                    i === chain.length - 1
                      ? 'border-[var(--blue)] bg-[var(--blue)] text-white'
                      : 'border-[var(--light-line)] bg-white/70 text-[var(--ink)]'
                  }`}
                >
                  {c}
                </span>
                {i < chain.length - 1 && (
                  <span className="hidden px-2 text-[var(--lav-dim)] sm:block" aria-hidden>
                    →
                  </span>
                )}
              </li>
            ))}
          </ol>
        </Fade>
      </div>
    </section>
  )
}
