import { Link } from 'react-router'
import { Rollover } from '@/components/Rollover'
import { Reveal } from '@/components/Reveal'
import MeshBackground from '@/components/MeshBackground'

/**
 * 01 — HERO. Navy colour field, editorial type on the left, layered
 * authentic product visuals on the right — DawnPulse (dark) oversized
 * with Framework First (light) overlapping. One CTA.
 */
export default function Hero() {
  return (
    <section className="relative overflow-hidden px-5 text-[var(--on-dark)] md:px-10" aria-labelledby="hero-heading">
      <MeshBackground />
      <div className="relative mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-14 pb-20 pt-24 md:min-h-[86vh] md:grid-cols-12 md:gap-8 md:pb-24 md:pt-28">
        <div className="md:col-span-6 lg:col-span-5">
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
            <p className="t-lede mt-6 max-w-md text-[var(--on-dark-dim)]">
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

        {/* Art-directed layered product composition — authentic screenshots only */}
        <div className="relative md:col-span-6 lg:col-span-7" aria-hidden="true">
          <Reveal delay={140}>
            <div className="relative ml-auto w-full max-w-[880px]">
              <div className="frame frame-dark rotate-[0.6deg] shadow-[0_40px_80px_-32px_rgba(0,0,0,0.65)]">
                <img
                  src="/work/dawnpulse-hero.png"
                  alt=""
                  width={1920}
                  height={1080}
                  loading="eager"
                  fetchPriority="high"
                  className="rounded-[2px]"
                />
              </div>
              <div className="absolute -bottom-10 -left-4 w-[46%] rotate-[-2deg] border border-[var(--on-dark-line)] bg-[var(--surface)] p-1.5 shadow-[0_28px_56px_-24px_rgba(0,0,0,0.6)] md:-left-10">
                <img
                  src="/work/frameworkfirst-hero.png"
                  alt=""
                  width={2160}
                  height={1350}
                  loading="eager"
                  className="rounded-[2px]"
                />
              </div>
              <span className="absolute -right-3 -top-3 hidden h-16 w-16 border-r-2 border-t-2 border-[var(--brand-on-dark)] md:block" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
