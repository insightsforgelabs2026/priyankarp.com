import { Link } from 'react-router'
import { Reveal } from '@/components/Reveal'

/** 07 — ABOUT. Genuine facts from the existing site. */
export default function About() {
  return (
    <section className="bg-[var(--surface)] px-5 py-16 md:px-10 md:py-24" aria-labelledby="about-heading">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 md:grid-cols-12">
        <div className="md:col-span-4">
          <Reveal>
            <p className="s-label"><span className="n">07</span> About</p>
          </Reveal>
          <Reveal delay={60}>
            <h2 id="about-heading" className="t-sec mt-6 text-[var(--ink)]">
              One senior designer. Every decision.
            </h2>
          </Reveal>
        </div>
        <div className="md:col-span-8">
          <Reveal delay={120}>
            <div className="max-w-2xl space-y-5 text-base leading-relaxed text-[var(--text-secondary)]">
              <p>
                Priyankar P is an independent design studio, led personally by Priyankar P. The early years were spent across design, digital and front-end development — brands, websites, campaigns and the code behind them. The last ten years have been focused on UX and product design for complex software.
              </p>
              <p>
                That combination matters in practice: product decisions are made with an understanding of how interfaces are built, so the work doesn’t fall apart between a design file and a shipped screen.
              </p>
            </div>
          </Reveal>
          <Reveal delay={180}>
            <Link to="/about" className="u-link mt-7 inline-block text-sm font-bold text-[var(--brand)]">
              More about the studio →
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
