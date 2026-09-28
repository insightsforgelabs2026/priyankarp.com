import { Link } from 'react-router'
import { Reveal } from '@/components/Reveal'
import MeshBackground from '@/components/MeshBackground'

/** 01 — HERO. Exact positioning line, dark technical mesh, quiet confidence. */
export default function Hero() {
  return (
    <section className="relative px-5 text-[var(--on-dark)] md:px-10" aria-labelledby="hero-heading">
      <MeshBackground />
      <div className="relative mx-auto max-w-[1440px] pb-20 pt-20 md:pb-32 md:pt-28">
        <div className="max-w-3xl">
          <Reveal delay={80}>
            <h1 id="hero-heading" className="t-hero">
              Complex products. Clearer experiences.
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="t-lede mt-6 max-w-xl text-[var(--on-dark-dim)]">
              Partnering with startups and product teams to solve difficult UX, product, and AI problems—from strategy and workflows to the final interface.
            </p>
          </Reveal>
          <Reveal delay={240}>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link to="/contact" className="btn">Start a Project</Link>
              <Link
                to="/work"
                className="inline-flex items-center gap-2 rounded-xl border-[1.5px] border-[var(--on-dark-line)] px-6 py-3 text-[0.92rem] font-bold text-[var(--on-dark)] transition-colors hover:border-[var(--on-dark)] hover:bg-white/5 active:translate-y-px"
              >
                View Selected Work
              </Link>
            </div>
          </Reveal>
          <Reveal delay={320}>
            <p className="t-meta mt-12 flex flex-wrap gap-x-5 gap-y-2 text-[var(--on-dark-dim)]">
              {['SaaS', 'Fintech', 'Health Care'].map((i) => (
                <span key={i}>{i}</span>
              ))}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
