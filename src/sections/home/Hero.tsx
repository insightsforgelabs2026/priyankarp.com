import { Link } from 'react-router'
import { Rollover } from '@/components/Rollover'
import { Reveal } from '@/components/Reveal'
import { BookCall } from '@/components/BookCall'
import MeshBackground from '@/components/MeshBackground'

/**
 * 01 — HERO. Eyebrow, outcome-led headline, one supporting sentence,
 * primary booking CTA + text link, and a personal note. Nothing else —
 * the proof strip and results directly below carry the evidence.
 */
export default function Hero() {
  return (
    <section className="relative overflow-hidden text-[var(--on-dark)]" aria-labelledby="hero-heading">
      <MeshBackground />
      <div className="relative mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="max-w-3xl pb-14 pt-16 md:pb-20 md:pt-24">
          <Reveal>
            <p className="t-meta text-[var(--brand-on-dark)]">Independent product design studio for B2B SaaS</p>
          </Reveal>
          <Reveal delay={80}>
            <h1 id="hero-heading" className="t-hero mt-5">
              I redesign confusing B2B SaaS workflows so users finish tasks faster.
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="t-lede mt-6 max-w-xl text-[var(--on-dark-dim)]">
              Fixed scope, fixed price, direct access to me. From user journeys to a working frontend.
            </p>
          </Reveal>
          <Reveal delay={200}>
            <div className="mt-9 flex flex-wrap items-center gap-6">
              <BookCall source="hero" />
              <Link
                to="/work"
                className="u-link text-[0.95rem] font-semibold text-[var(--on-dark)]"
              >
                <Rollover text="See the results" />
              </Link>
            </div>
          </Reveal>
          {/* [[REPLACE: headshot]] — founder photo goes here when supplied */}
          <Reveal delay={260}>
            <p className="t-meta mt-10 text-[var(--on-dark-dim)]">
              Hi, I’m Priyankar. I lead every project personally.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
