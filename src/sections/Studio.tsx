import { Fade } from '@/components/anim'

export default function Studio() {
  return (
    <section id="studio" className="bg-[var(--lav)] px-5 py-24 text-[var(--ink)] md:px-10 md:py-36">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-14 md:grid-cols-12">
        <div className="md:col-span-7">
          <Fade>
            <p className="font-mono2 text-[11px] uppercase tracking-[0.14em] text-[var(--blue)]">
              The studio
            </p>
            <h2 className="mt-5 text-4xl font-extralight leading-[1.12] tracking-[-0.01em] md:text-6xl">
              An independent studio with an{' '}
              <span className="grad-text font-light">agency pedigree.</span>
            </h2>
            <p className="mt-8 max-w-xl text-base font-light leading-relaxed text-[var(--lav-dim)] md:text-lg">
              PRP® Design Studio is the independent practice of a senior
              product & UX designer with twenty years across startups, studios
              and scale-ups. Big agencies sell you the senior team and staff
              you with the junior one — here, the person you brief is the
              person who researches, designs, tests and delivers.
            </p>
          </Fade>
          <Fade delay={0.12}>
            <div className="mt-12 flex items-center gap-6">
              <img src="/logo-blue.png" alt="PRP" className="h-20 w-auto md:h-28" />
              <div className="border-l border-[var(--light-line)] pl-6">
                <p className="font-mono2 text-[10px] uppercase tracking-[0.12em] text-[var(--lav-dim)]">
                  Founded & led by
                </p>
                <p className="mt-1 text-xl font-light">Priyanka RP</p>
                <p className="text-sm font-light text-[var(--lav-dim)]">
                  Principal Product & UX Designer
                </p>
              </div>
            </div>
          </Fade>
        </div>

        <div className="md:col-span-4 md:col-start-9">
          <Fade delay={0.15}>
            <div className="rounded-2xl border border-[var(--light-line)] bg-white/60 p-7">
              <p className="font-mono2 text-[10px] uppercase tracking-[0.12em] text-[var(--blue)]">
                How the studio works
              </p>
              <ul className="mt-5 space-y-4 text-sm font-light leading-relaxed text-[var(--lav-dim)]">
                {[
                  'Direct line to the designer — no account managers',
                  'Senior hands on every deliverable, end to end',
                  'Embedded with your product & engineering teams',
                  'Systems and docs your team keeps after handoff',
                ].map((t, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="font-mono2 text-[11px] font-medium text-[var(--blue)]">
                      0{i + 1}
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </Fade>
        </div>
      </div>
    </section>
  )
}
