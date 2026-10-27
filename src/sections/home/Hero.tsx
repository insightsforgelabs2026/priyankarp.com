import { Link } from 'react-router'
import { Rollover } from '@/components/Rollover'
import { Reveal } from '@/components/Reveal'
import HeroBackground from '@/components/HeroBackground'

/**
 * 01 — HERO. One-stop positioning over the quiet animated background:
 * headline, lede and enquiry paths on the left; a composed pair of genuine
 * project interfaces on the right — the Framework First website and the
 * DawnPulse product — captioned as real client work.
 */
export default function Hero() {
  return (
    <section className="relative overflow-hidden text-[var(--on-dark)]" aria-labelledby="hero-heading">
      <HeroBackground />
      <div className="relative mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="grid grid-cols-1 items-center gap-14 pb-20 pt-32 md:grid-cols-12 md:gap-10 md:pb-28 md:pt-44">
          <div className="md:col-span-6">
            <Reveal>
              <p className="t-meta text-[var(--brand-on-dark)]">Independent Product Design Studio · SaaS · AI</p>
            </Reveal>
            <Reveal delay={80}>
              <h1 id="hero-heading" className="t-hero mt-7">
                One design partner.
                <br />
                <span className="text-[#c3c7d9]">From brand to digital product.</span>
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-7 max-w-[540px] text-[17px] leading-relaxed text-[var(--on-dark-dim)]">
                Brand identity, websites, product UX and AI experiences — designed and built by one
                senior designer, under one roof.
              </p>
            </Reveal>
            <Reveal delay={220}>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link to="/contact" className="btn">
                  <Rollover text="Book a Strategy Call" />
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

          {/* Genuine project work — one composed scene, clearly captioned */}
          <Reveal delay={180} className="md:col-span-6">
            <div className="relative mx-auto max-w-[560px]">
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
              {/* product — DawnPulse (real project), overlapping to show range */}
              <div className="frame frame-dark relative z-10 -mt-8 w-[72%] p-2 md:-mt-12">
                <img
                  src="/work/dawnpulse-1.webp"
                  alt="DawnPulse — product interface designed and built by the studio"
                  width={1280}
                  height={720}
                  loading="eager"
                  className="aspect-video w-full object-cover object-top"
                />
              </div>
              <p className="t-meta mt-4 flex justify-between text-[9px] text-[var(--on-dark-dim)]">
                <span>Product UX — DawnPulse</span>
                <span>Website — Framework First</span>
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
