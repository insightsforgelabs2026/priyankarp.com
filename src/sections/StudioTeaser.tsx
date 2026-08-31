import { Link } from 'react-router'
import { Fade } from '@/components/anim'

export default function StudioTeaser() {
  return (
    <section className="bg-[var(--lav)] px-5 py-24 text-[var(--ink)] md:px-10 md:py-36">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 md:grid-cols-12">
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
              Priyankar P — Design Studio is the independent practice of a senior
              product & UX designer with twenty years across startups, studios
              and scale-ups. The person you brief is the person who
              researches, designs, tests and delivers.
            </p>
          </Fade>
          <Fade delay={0.12}>
            <Link
              to="/studio"
              data-cursor="More"
              className="mt-10 inline-flex items-center gap-2 rounded-full border border-[var(--ink)]/20 px-6 py-3 text-sm font-light text-[var(--ink)] transition-colors hover:border-[var(--blue)] hover:text-[var(--blue)]"
            >
              About the studio <span aria-hidden>→</span>
            </Link>
          </Fade>
        </div>
        <div className="md:col-span-4 md:col-start-9">
          <Fade delay={0.15}>
            <div className="rounded-2xl border border-[var(--light-line)] bg-white/60 p-7">
              <img src="/logo-blue.png" alt="PRP" className="h-16 w-auto" />
              <div className="mt-5 border-t border-[var(--light-line)] pt-5">
                <p className="font-mono2 text-[10px] uppercase tracking-[0.12em] text-[var(--lav-dim)]">
                  Founded & led by
                </p>
                <p className="mt-1 text-xl font-light">Priyankar P</p>
                <p className="text-sm font-light text-[var(--lav-dim)]">
                  Principal Product & UX Designer
                </p>
              </div>
            </div>
          </Fade>
        </div>
      </div>
    </section>
  )
}
