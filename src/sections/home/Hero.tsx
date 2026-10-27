import { Link } from 'react-router'
import { Rollover } from '@/components/Rollover'
import { Reveal } from '@/components/Reveal'
import HeroBackground from '@/components/HeroBackground'

/**
 * 01 — HERO. One-stop positioning over the animated background: headline,
 * lede and enquiry paths on the left; a connected ecosystem composition on
 * the right built only from genuine assets — the studio identity, the
 * Framework First website and the DawnPulse product interface.
 */
export default function Hero() {
  return (
    <section className="relative overflow-hidden text-[var(--on-dark)]" aria-labelledby="hero-heading">
      <HeroBackground />
      <div className="relative mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="grid grid-cols-1 items-center gap-14 pb-14 pt-32 md:grid-cols-12 md:gap-10 md:pb-20 md:pt-44">
          <div className="md:col-span-6">
            <Reveal>
              <p className="t-meta text-[var(--brand-on-dark)]">Independent Product Design Studio · SaaS · AI</p>
            </Reveal>
            <Reveal delay={80}>
              <h1 id="hero-heading" className="t-hero mt-8">
                One design partner.
                <br />
                <span className="text-[var(--on-dark-dim)]">From brand to digital product.</span>
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-7 max-w-md text-[17px] leading-relaxed text-[var(--on-dark-dim)]">
                Brand identity, websites, product UX and AI experiences — designed and built by one
                senior designer, under one roof.
              </p>
            </Reveal>
            <Reveal delay={220}>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link to="/contact" className="btn">
                  <Rollover text="Discuss Your Project" />
                </Link>
                <Link
                  to="/services"
                  className="u-link inline-flex items-center gap-2 text-[0.95rem] font-semibold text-[var(--on-dark)]"
                >
                  Explore Services →
                </Link>
              </div>
            </Reveal>
          </div>

          {/* Connected ecosystem — genuine project assets, clearly captioned */}
          <Reveal delay={180} className="md:col-span-6">
            <div className="relative mx-auto max-w-[560px]">
              {/* ambient light separating the composition from the background */}
              <div
                className="pointer-events-none absolute -inset-10 rounded-full"
                aria-hidden
                style={{ background: 'radial-gradient(closest-side, rgba(23,23,232,0.25), transparent)' }}
              />
              {/* identity tile */}
              <div className="absolute -left-3 -top-6 z-10 flex items-center gap-3 rounded-[var(--r-lg)] border border-[var(--on-dark-line)] bg-[rgba(23,32,51,0.85)] px-4 py-3 backdrop-blur-sm md:-left-8">
                <img src="/logo-white.png" alt="" width={26} height={26} className="h-6 w-auto" />
                <div>
                  <p className="text-[12px] font-bold leading-tight">Priyankar P</p>
                  <p className="t-meta text-[9px] text-[var(--on-dark-dim)]">Brand identity</p>
                </div>
              </div>
              {/* website — Framework First (real project) */}
              <div className="frame frame-dark relative ml-auto w-[78%] p-2">
                <img
                  src="/work/frameworkfirst-1.webp"
                  alt="Framework First — website designed and built by the studio"
                  width={1080}
                  height={675}
                  loading="eager"
                  className="aspect-[8/5] w-full object-cover object-top"
                />
              </div>
              <p className="t-meta relative z-20 mt-2.5 text-right text-[9px] text-[var(--on-dark)] [text-shadow:0_1px_2px_rgba(10,14,26,0.95),0_0_6px_rgba(10,14,26,0.85)]">Website — Framework First</p>
              {/* product — DawnPulse (real project), overlapping to show connection */}
              <div className="frame frame-dark relative z-10 -mt-6 w-[72%] p-2 shadow-[0_28px_64px_rgba(0,0,0,0.45)] md:-mt-14">
                <img
                  src="/work/dawnpulse-1.webp"
                  alt="DawnPulse — product interface designed and built by the studio"
                  width={1280}
                  height={720}
                  loading="eager"
                  className="aspect-video w-full object-cover object-top"
                />
              </div>
              <p className="t-meta mt-2.5 text-[9px] text-[var(--on-dark-dim)]">Product UX — DawnPulse</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
