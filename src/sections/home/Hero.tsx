import { Link } from 'react-router'
import { Reveal } from '@/components/Reveal'

/**
 * Hero background — dark technical mesh: fine grid, fluid diagonal
 * surface lines, cobalt + warm amber light, layered depth.
 * Pure SVG/CSS, drawn for this site. No generated artwork.
 */
function MeshBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden>
      {/* base */}
      <div className="absolute inset-0 bg-[#07071a]" />
      {/* fine grid */}
      <svg className="absolute inset-0 h-full w-full opacity-[0.35]">
        <defs>
          <pattern id="fg" width="48" height="48" patternUnits="userSpaceOnUse">
            <path d="M48 0H0v48" fill="none" stroke="rgba(139,139,255,0.10)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#fg)" />
      </svg>
      {/* fluid surface lines */}
      <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none" viewBox="0 0 1440 800">
        <defs>
          <linearGradient id="meshline" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="rgba(23,23,232,0)" />
            <stop offset="0.45" stopColor="rgba(139,139,255,0.28)" />
            <stop offset="0.75" stopColor="rgba(255,158,44,0.14)" />
            <stop offset="1" stopColor="rgba(23,23,232,0)" />
          </linearGradient>
        </defs>
        {[
          'M0 620 C 320 540, 620 660, 900 560 S 1320 480, 1440 540',
          'M0 680 C 340 590, 660 720, 940 620 S 1330 540, 1440 600',
          'M0 560 C 300 480, 580 600, 860 500 S 1310 420, 1440 480',
          'M0 740 C 360 640, 700 780, 980 680 S 1340 600, 1440 660',
          'M0 500 C 280 420, 540 540, 820 440 S 1290 360, 1440 420',
        ].map((d, i) => (
          <path key={i} d={d} fill="none" stroke="url(#meshline)" strokeWidth="1.2" opacity={0.9 - i * 0.12} />
        ))}
      </svg>
      {/* light: cobalt upper-left, warm amber lower-right */}
      <div className="absolute -left-40 -top-40 h-[560px] w-[560px] rounded-full opacity-30" style={{ background: 'radial-gradient(closest-side, rgba(23,23,232,0.55), transparent)' }} />
      <div className="absolute -bottom-48 -right-32 h-[520px] w-[520px] rounded-full opacity-25" style={{ background: 'radial-gradient(closest-side, rgba(255,158,44,0.5), transparent)' }} />
      {/* depth: fade to page ground at bottom */}
      <div className="absolute inset-x-0 bottom-0 h-40" style={{ background: 'linear-gradient(to bottom, transparent, rgba(7,7,26,0.9))' }} />
    </div>
  )
}

/** 01 — HERO. Exact positioning line, dark technical mesh, quiet confidence. */
export default function Hero() {
  return (
    <section className="relative px-5 text-[var(--on-dark)] md:px-10" aria-labelledby="hero-heading">
      <MeshBackground />
      <div className="relative mx-auto max-w-[1440px] pb-24 pt-20 md:pb-32 md:pt-28">
        <div className="max-w-3xl">
          <Reveal>
            <p className="t-meta text-[var(--on-dark-dim)]">
              <span className="text-[var(--brand-on-dark)]">Priyankar P — Independent design studio</span>
            </p>
          </Reveal>
          <Reveal delay={80}>
            <h1 id="hero-heading" className="t-hero mt-6">
              Senior Agentic AI Product Designer | B2B SaaS UX/UI Expert
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="t-lede mt-6 max-w-xl text-[var(--on-dark-dim)]">
              20 years of design experience solving complex digital problems — product design for companies working across AI, SaaS, enterprise and digital products.
            </p>
          </Reveal>
          <Reveal delay={240}>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link to="/work" className="btn">View Work</Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-xl border-[1.5px] border-[var(--on-dark-line)] px-6 py-3 text-[0.92rem] font-bold text-[var(--on-dark)] transition-colors hover:border-[var(--on-dark)] hover:bg-white/5 active:translate-y-px"
              >
                Start a Project
              </Link>
            </div>
          </Reveal>
          <Reveal delay={320}>
            <p className="t-meta mt-14 flex flex-wrap gap-x-5 gap-y-2 text-[var(--on-dark-dim)]">
              {['Industrial', 'Healthcare', 'E-commerce', 'AI', 'Gaming', 'Digital Marketing', 'Automotive', 'Enterprise'].map((i) => (
                <span key={i}>{i}</span>
              ))}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
