import { Link } from 'react-router'
import { Rollover } from '@/components/Rollover'
import { Reveal } from '@/components/Reveal'
import MeshBackground from '@/components/MeshBackground'

/**
 * 01 — HERO. Editorial split: type on the left, one authentic DawnPulse
 * interface panel on the right, deliberately cropped by the viewport edge —
 * the work behind the words. Two CTAs: Discuss a Project, Explore Selected Work.
 */
export default function Hero() {
  return (
    <section className="relative overflow-hidden text-[var(--on-dark)]" aria-labelledby="hero-heading">
      <MeshBackground />
      <div className="relative mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="grid grid-cols-1 gap-12 pb-16 pt-20 md:grid-cols-12 md:items-center md:gap-8 md:pb-24 md:pt-28 lg:min-h-[82vh]">
          <div className="md:col-span-6 lg:col-span-6">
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
              <p className="t-lede mt-6 max-w-lg text-[var(--on-dark-dim)]">
                I help SaaS, enterprise, and AI teams turn complex workflows into intuitive digital products — from
                product design to development.
              </p>
            </Reveal>
            <Reveal delay={200}>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link to="/contact" className="btn">
                  <Rollover text="Discuss a Project" /> →
                </Link>
                <Link
                  to="/work"
                  className="inline-flex items-center gap-2 rounded-[6px] border-[1.5px] border-[var(--on-dark-line)] px-6 py-[0.85rem] text-[0.95rem] font-semibold text-[var(--on-dark)] transition-colors hover:border-[var(--on-dark)]"
                >
                  <Rollover text="Explore Selected Work" />
                </Link>
              </div>
            </Reveal>
            <Reveal delay={260}>
              <p className="t-meta mt-10 text-[var(--on-dark-dim)]">
                Product Design · AI Product UX · Branding · Development
              </p>
            </Reveal>
          </div>

          {/* One authentic product frame, cropped by the composition — not floating UI */}
          <div className="relative md:col-span-6 lg:col-span-6">
            <Reveal delay={140}>
              <figure>
                <div className="frame frame-dark overflow-hidden">
                  <img
                    src="/work/dawnpulse-hero.png"
                    alt="DawnPulse — the independent audit layer for marketing data, designed and built by the studio"
                    width={1920}
                    height={1080}
                    loading="eager"
                    fetchPriority="high"
                    className="rounded-[2px]"
                  />
                </div>
                <figcaption className="mt-4 flex items-baseline justify-between gap-4 text-[13px] text-[var(--on-dark-dim)]">
                  <span className="font-semibold text-[var(--on-dark)]">DawnPulse</span>
                  <span>Marketing data audit — brand, site and product, designed and built here</span>
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
