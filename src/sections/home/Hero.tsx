import { Link } from 'react-router'
import { Reveal } from '@/components/Reveal'
import HeroBackground from '@/components/HeroBackground'

/**
 * 01 — HERO. Text-led editorial banner with a purpose-designed SVG visual:
 * a product interface composition with workflow connections (banners/home.svg).
 */
export default function Hero() {
  return (
    <section className="relative overflow-hidden text-[var(--on-dark)]" aria-labelledby="hero-heading">
      <HeroBackground />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[46%] lg:block"
        style={{
          WebkitMaskImage: 'linear-gradient(to left, black 45%, transparent 92%)',
          maskImage: 'linear-gradient(to left, black 45%, transparent 92%)',
        }}
      >
        <div className="flex h-full items-center justify-end pr-6 opacity-90">
          <img src="/banners/home.svg" alt="" width="560" height="400" loading="eager" fetchPriority="high" className="w-full max-w-[600px]" />
        </div>
      </div>
      <div className="relative mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="pb-14 pt-24 md:pb-20 md:pt-32">
          <Reveal delay={80}>
            <h1 id="hero-heading" className="t-hero mt-7 max-w-4xl">
              We design SaaS products and AI-powered experiences people understand.
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-7 max-w-[540px] text-[17px] leading-relaxed text-[var(--on-dark-dim)]">
              PriyankarP.com is a founder-led digital product design company. We help
              businesses build better SaaS products, AI-powered experiences and scalable
              digital systems, working with clients in India and internationally.
            </p>
          </Reveal>
          <Reveal delay={220}>
            <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-4">
              <Link to="/contact" className="btn">
                Book a free intro call
              </Link>
              <Link to="/work" className="btn-ghost-on-dark">
                See our work
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
