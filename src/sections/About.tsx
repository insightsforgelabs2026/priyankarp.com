import { MaskText, Fade } from '@/components/anim'

const stats = [
  { k: '01', label: 'Years of design practice', value: '20+' },
  { k: '02', label: 'Clients in active engagement', value: '02' },
  { k: '03', label: 'Designers on your project', value: '01' },
]

export default function About() {
  return (
    <section id="about" className="border-t border-[var(--line)] px-5 py-24 md:px-10 md:py-36">
      <div className="grid grid-cols-1 gap-16 md:grid-cols-12">
        {/* sticky identity column */}
        <div className="md:col-span-5">
          <div className="md:sticky md:top-32">
            <p className="font-mono2 text-[11px] text-[var(--signal)]">The Studio — Who</p>
            <MaskText
              className="mt-6 font-display text-[13vw] leading-[0.88] md:text-[4.6vw]"
              lines={[
                <span key="a">Agency</span>,
                <span key="b" className="text-outline">thinking.</span>,
                <span key="c">Independent</span>,
                <span key="d">
                  <span className="text-[var(--signal)]">attention.</span>
                </span>,
              ]}
            />
          </div>
        </div>

        {/* scrolling narrative column */}
        <div className="md:col-span-6 md:col-start-7">
          <Fade>
            <p className="text-xl font-light leading-relaxed text-[var(--paper)] md:text-2xl">
              PRP® is the independent studio of a senior product & UX designer
              with two decades in the field — deliberately small, so every
              project gets principal-level work.
            </p>
          </Fade>
          <Fade delay={0.1}>
            <p className="mt-8 text-base font-light leading-relaxed text-[var(--paper-dim)] md:text-lg">
              Big agencies sell you the senior team and staff you with the
              junior one. Here, the person you brief is the person who
              researches, designs, tests and delivers. Twenty years across
              startups, studios and scale-ups means the studio moves fast where
              others schedule meetings — and the work ships the way it was
              designed.
            </p>
          </Fade>
          <Fade delay={0.15}>
            <p className="mt-6 text-base font-light leading-relaxed text-[var(--paper-dim)] md:text-lg">
              The focus is UX: research, flows, systems and interaction that
              make complex products feel obvious.
            </p>
          </Fade>

          <div className="mt-16">
            {stats.map((s, i) => (
              <Fade key={s.k} delay={i * 0.08}>
                <div className="flex items-baseline justify-between border-t border-[var(--line)] py-6">
                  <span className="font-mono2 text-[11px] text-[var(--paper-dim)]">
                    {s.k} — {s.label}
                  </span>
                  <span className="font-display text-5xl md:text-7xl">{s.value}</span>
                </div>
              </Fade>
            ))}
            <div className="border-t border-[var(--line)]" />
          </div>
        </div>
      </div>
    </section>
  )
}
