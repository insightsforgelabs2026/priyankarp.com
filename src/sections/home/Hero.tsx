import { Link } from 'react-router'
import { Rollover } from '@/components/Rollover'
import { Reveal } from '@/components/Reveal'
import HeroBackground from '@/components/HeroBackground'

/**
 * 01 — HERO. Text-led editorial banner: pain-led headline, solo positioning,
 * the 2-Week UX Diagnostic as the hero offer. No banner imagery.
 */
export default function Hero() {
  return (
    <section className="relative overflow-hidden text-[var(--on-dark)]" aria-labelledby="hero-heading">
      <HeroBackground />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[38%] lg:block"
        style={{
          WebkitMaskImage: 'linear-gradient(to left, black 40%, transparent 95%)',
          maskImage: 'linear-gradient(to left, black 40%, transparent 95%)',
        }}
      >
        <img
          src="/banners/home.webp"
          alt=""
          width="1920"
          height="1088"
          loading="eager"
          fetchPriority="high"
          className="h-full w-full object-cover object-center opacity-70"
        />
      </div>
      <div className="relative mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="pb-16 pt-32 md:pb-24 md:pt-44">
          <Reveal>
            <p className="t-meta text-[var(--brand-on-dark)]">Solo Product Designer · SaaS · AI · Complex Products</p>
          </Reveal>
          <Reveal delay={80}>
            <h1 id="hero-heading" className="t-hero mt-7 max-w-4xl">
              Product design for complex digital products.
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-7 max-w-[540px] text-[17px] leading-relaxed text-[var(--on-dark-dim)]">
              I help SaaS teams and growing businesses make their products easier to understand,
              use and build on—from core workflows to AI-powered experiences.
            </p>
          </Reveal>
          <Reveal delay={220}>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link to="/contact" className="btn">
                <Rollover text="Discuss your project" />
              </Link>
              <Link
                to="/services"
                className="u-link inline-flex items-center gap-2 text-[0.95rem] font-semibold text-[var(--on-dark)]"
              >
                Explore services →
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
