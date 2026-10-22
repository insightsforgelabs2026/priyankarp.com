import { Reveal } from '@/components/Reveal'

/**
 * 02 — INTRO. What the studio is and who it serves, in plain terms.
 * Editorial two-column: statement headline left, illustration right.
 */
export default function Intro() {
  return (
    <section className="px-5 py-16 md:px-10 md:py-24" aria-labelledby="intro-heading">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 md:grid-cols-12">
        <div className="md:col-span-7">
          <Reveal>
            <h2 id="intro-heading" className="t-sec max-w-xl text-[var(--ink)]">
              Product design for B2B and AI software
            </h2>
          </Reveal>
          <Reveal delay={80}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--text-secondary)]">
              Priyankar P is an independent product design studio specialising in SaaS platforms, enterprise
              software and digital product experiences. The studio works with product teams to improve
              usability, increase product adoption and reduce friction in complex digital systems.
            </p>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--text-secondary)]">
              The work spans UX, front-end and AI-assisted workflows — always adapted to the product, never
              applied as a template.
            </p>
          </Reveal>
          <Reveal delay={200}>
            <p className="t-sub mt-10 text-[var(--ink)]">
              See how the work is done
            </p>
            <a href="/work" className="u-link mt-4 inline-block text-sm font-semibold text-[var(--brand)]">
              Explore the case studies →
            </a>
          </Reveal>
        </div>
        <Reveal delay={120} className="md:col-span-5">
          {/* orbital system illustration — drawn in the studio palette */}
          <svg viewBox="0 0 480 420" className="mx-auto w-full max-w-md" fill="none" role="img" aria-label="Abstract orbital illustration of a design system">
            <ellipse cx="240" cy="210" rx="220" ry="90" stroke="rgba(23,23,232,0.25)" strokeWidth="1" transform="rotate(-14 240 210)" />
            <ellipse cx="240" cy="210" rx="170" ry="66" stroke="rgba(23,23,232,0.4)" strokeWidth="1" transform="rotate(-14 240 210)" />
            <path d="M240 90 L268 182 L360 210 L268 238 L240 330 L212 238 L120 210 L212 182 Z" fill="url(#starGrad)" />
            <path d="M330 70 L340 98 L368 108 L340 118 L330 146 L320 118 L292 108 L320 98 Z" fill="rgba(23,23,232,0.35)" />
            <path d="M150 290 L157 310 L177 317 L157 324 L150 344 L143 324 L123 317 L143 310 Z" fill="rgba(234,228,255,0.9)" stroke="rgba(23,23,232,0.3)" />
            <circle cx="395" cy="300" r="5" fill="#1717e8" opacity="0.8" />
            <circle cx="90" cy="130" r="4" fill="#1717e8" opacity="0.5" />
            <defs>
              <linearGradient id="starGrad" x1="120" y1="90" x2="360" y2="330">
                <stop offset="0" stopColor="#8b8bff" />
                <stop offset="1" stopColor="#1717e8" />
              </linearGradient>
            </defs>
          </svg>
        </Reveal>
      </div>
    </section>
  )
}
