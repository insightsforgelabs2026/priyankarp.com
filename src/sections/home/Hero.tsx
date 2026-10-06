import { Link } from 'react-router'
import { Rollover } from '@/components/Rollover'
import { Reveal } from '@/components/Reveal'
import MeshBackground from '@/components/MeshBackground'

/**
 * 01 — HERO. Editorial split: type on the left, authentic work on the right —
 * a full-frame DawnPulse screenshot with a framed Framework First card
 * overlapping the corner. The two projects look like the two different
 * products they are. Two CTAs: Discuss a Project, Explore Selected Work.
 */
export default function Hero() {
  return (
    <section className="relative overflow-hidden text-[var(--on-dark)]" aria-labelledby="hero-heading">
      <MeshBackground />
      <div className="relative mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="grid grid-cols-1 gap-14 pb-16 pt-20 md:grid-cols-12 md:gap-10 md:pb-24 md:pt-28 lg:items-center">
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

          {/* Authentic work, composed inside the container — both frames link to their case studies */}
          <div className="md:col-span-6 lg:col-span-6">
            <Reveal delay={140}>
              <div className="relative pr-10 pb-14 lg:pr-14">
                <Link to="/work/dawnpulse" className="group block" aria-label="DawnPulse case study">
                  <div className="frame frame-dark overflow-hidden">
                    <img
                      src="/work/dawnpulse-hero.png"
                      alt="DawnPulse — the independent audit layer for marketing data, designed and built by the studio"
                      width={1920}
                      height={1080}
                      loading="eager"
                      fetchPriority="high"
                      className="rounded-[2px] transition-transform duration-500 group-hover:scale-[1.01]"
                    />
                  </div>
                  <p className="mt-3 text-[13px] text-[var(--on-dark-dim)]">
                    <span className="font-semibold text-[var(--on-dark)]">DawnPulse</span>
                    <span aria-hidden="true"> — </span>Marketing data audit, designed and built here
                  </p>
                </Link>
                <Link
                  to="/work/framework-first"
                  className="group absolute bottom-0 right-0 hidden w-[44%] md:block"
                  aria-label="Framework First case study"
                >
                  <div className="frame overflow-hidden bg-[var(--surface)] shadow-[0_24px_64px_rgba(7,7,26,0.45)] transition-transform duration-500 group-hover:-translate-y-1">
                    <img
                      src="/work/frameworkfirst-hero.png"
                      alt="Framework First — a structured learning platform, designed and built by the studio"
                      width={2160}
                      height={1350}
                      loading="lazy"
                      className="aspect-[8/5] w-full object-cover object-top"
                    />
                  </div>
                  <p className="mt-2.5 text-[12px] text-[var(--on-dark-dim)]">
                    <span className="font-semibold text-[var(--on-dark)]">Framework First</span>
                    <span aria-hidden="true"> — </span>Learning platform
                  </p>
                </Link>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Credibility — verifiable facts only, no logos or invented numbers */}
        <Reveal delay={320}>
          <dl className="grid grid-cols-1 gap-6 border-t border-[var(--on-dark-line)] pb-16 pt-10 sm:grid-cols-3 md:pb-20 md:pt-12">
            <div>
              <dt className="t-meta text-[var(--brand-on-dark)]">Experience</dt>
              <dd className="mt-2 text-[15px] leading-relaxed text-[var(--on-dark-dim)]">
                20+ years across design and front-end development — 10+ in UX and product design.
              </dd>
            </div>
            <div>
              <dt className="t-meta text-[var(--brand-on-dark)]">Who you work with</dt>
              <dd className="mt-2 text-[15px] leading-relaxed text-[var(--on-dark-dim)]">
                The founder, directly — from first conversation to final handoff.
              </dd>
            </div>
            <div>
              <dt className="t-meta text-[var(--brand-on-dark)]">How it ends</dt>
              <dd className="mt-2 text-[15px] leading-relaxed text-[var(--on-dark-dim)]">
                Design files, a working frontend, or both — documented for your team.
              </dd>
            </div>
          </dl>
        </Reveal>
      </div>
    </section>
  )
}
