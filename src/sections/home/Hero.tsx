import { Link } from 'react-router'
import { Reveal } from '@/components/Reveal'

/**
 * 01 — HERO. Editorial, quiet, confident.
 * Left: positioning. Right: the work itself as the only visual material.
 */
export default function Hero() {
  return (
    <section className="px-5 md:px-10" aria-labelledby="hero-heading">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 pb-16 pt-14 md:grid-cols-12 md:gap-8 md:pb-24 md:pt-24 lg:gap-12">
        <div className="md:col-span-7 lg:col-span-6">
          <Reveal>
            <p className="t-meta text-[var(--text-muted)]">
              <span className="text-[var(--brand)]">Independent product design studio</span>
            </p>
          </Reveal>
          <Reveal delay={80}>
            <h1 id="hero-heading" className="t-hero mt-6 max-w-xl text-[var(--ink)]">
              We solve complex product problems through design.
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="t-lede mt-6 max-w-lg text-[var(--text-secondary)]">
              Product design for AI, SaaS and digital products that need to become easier to understand, use and scale.
            </p>
          </Reveal>
          <Reveal delay={240}>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link to="/work" className="btn">View Work</Link>
              <Link to="/contact" className="btn-ghost">Start a Project</Link>
            </div>
          </Reveal>
        </div>
        <div className="md:col-span-5 lg:col-span-6">
          <Reveal delay={200} className="md:pt-10">
            <Link to="/work/dawnpulse" className="group block" aria-label="DawnPulse case study">
              <div className="frame">
                <img
                  src="/work/dawnpulse-hero.png"
                  alt="DawnPulse — a plain-English daily marketing briefing, designed to be read in sixty seconds"
                  width={1440}
                  height={900}
                  fetchPriority="high"
                  className="transition-transform duration-500 group-hover:scale-[1.01]"
                />
              </div>
              <p className="mt-3 flex items-baseline justify-between text-[13px]">
                <span className="font-bold text-[var(--ink)]">DawnPulse</span>
                <span className="text-[var(--text-muted)]">SaaS · Marketing analytics — from dashboard fatigue to a 60-second daily briefing</span>
              </p>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
