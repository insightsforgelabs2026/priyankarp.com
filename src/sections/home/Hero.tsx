import { Link } from 'react-router'
import { Rollover } from '@/components/Rollover'
import { Reveal } from '@/components/Reveal'
import MeshBackground from '@/components/MeshBackground'

/** 01 — HERO. Exact positioning line, dark technical mesh, quiet confidence. */
export default function Hero() {
  return (
    <section className="relative px-5 text-[var(--on-dark)] md:px-10" aria-labelledby="hero-heading">
      <MeshBackground />
      <div className="relative mx-auto max-w-[1440px] flex min-h-[68vh] flex-col justify-center pb-16 pt-24 md:min-h-[72vh] md:pb-24">
        <div className="max-w-4xl">
          <Reveal delay={80}>
            <h1 id="hero-heading" className="t-hero">
              Complex products. Clearer experiences.
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="t-lede mt-6 max-w-xl text-[var(--on-dark-dim)]">
              I help SaaS, enterprise and AI product teams simplify complex workflows, solve usability problems and build products people can use with confidence.
            </p>
          </Reveal>
          <Reveal delay={200}>
            <p className="t-meta mt-6 text-[var(--on-dark-dim)]">
              20+ years designing complex software — SaaS, enterprise and AI products
            </p>
          </Reveal>
          <Reveal delay={240}>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link to="/contact" className="btn">
                <Rollover text="Request a Product Audit" /> →
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
