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
              Your product has a problem. Let’s find it.
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="t-lede mt-6 max-w-xl text-[var(--on-dark-dim)]">
              I help product teams uncover UX problems, simplify complicated workflows, and design better digital products.
            </p>
          </Reveal>
          <Reveal delay={200}>
            <p className="t-meta mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[var(--on-dark-dim)]">
              {['20+ years', 'Product Design', 'UX Strategy', 'AI/ML', 'SaaS', 'Enterprise'].map((i) => (
                <span key={i}>{i}</span>
              ))}
            </p>
          </Reveal>
          <Reveal delay={240}>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link to="/contact" className="btn">Start a Project →</Link>
              <Link
                to="/services/ux-design-audit"
                className="inline-flex items-center gap-2 rounded-xl border-[1.5px] border-[var(--on-dark-line)] px-6 py-3 text-[0.92rem] font-bold text-[var(--on-dark)] transition-colors hover:border-[var(--on-dark)] hover:bg-white/5 active:translate-y-px"
              >
                Request a Product Audit →
              </Link>
            </div>
          </Reveal>
          <Reveal delay={300}>
            <p className="t-meta mt-10 flex flex-wrap items-center gap-x-3 gap-y-2 text-[var(--on-dark-dim)]" aria-label="Problem to product">
              {['Problem', 'Insight', 'Design', 'Product'].map((step, i, arr) => (
                <span key={step} className="flex items-center gap-3">
                  <span className="border border-[var(--on-dark-line)] px-3 py-1.5 text-[var(--on-dark)]">{step}</span>
                  {i < arr.length - 1 && <span className="text-[var(--brand-on-dark)]" aria-hidden>→</span>}
                </span>
              ))}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
