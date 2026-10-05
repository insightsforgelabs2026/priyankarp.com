import { Link } from 'react-router'
import { Rollover } from '@/components/Rollover'
import { Reveal } from '@/components/Reveal'
import MeshBackground from '@/components/MeshBackground'

/** 01 — HERO. Navy colour field, editorial type, one CTA. */
export default function Hero() {
  return (
    <section className="relative overflow-hidden px-5 text-[var(--on-dark)] md:px-10" aria-labelledby="hero-heading">
      <MeshBackground />
      <div className="relative mx-auto flex max-w-[1440px] flex-col justify-center pb-20 pt-24 md:min-h-[72vh] md:pb-24 md:pt-28">
        <div className="max-w-4xl">
          <Reveal>
            <p className="t-meta text-[var(--brand-on-dark)]">Independent product design studio</p>
          </Reveal>
          <Reveal delay={80}>
            <h1 id="hero-heading" className="t-hero mt-5">
              Complex products.
              <br />
              Clearer experiences.
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="t-lede mt-6 max-w-xl text-[var(--on-dark-dim)]">
              I help SaaS, enterprise and AI product teams simplify complex workflows and turn product ideas into
              clear, usable digital experiences — from product design and UX to brand and frontend development.
            </p>
          </Reveal>
          <Reveal delay={200}>
            <div className="mt-9">
              <Link to="/contact" className="btn">
                <Rollover text="Request a Product Audit" /> →
              </Link>
            </div>
          </Reveal>
          <Reveal delay={260}>
            <p className="t-meta mt-10 text-[var(--on-dark-dim)]">
              Product Design · AI Product UX · Branding · Development
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
