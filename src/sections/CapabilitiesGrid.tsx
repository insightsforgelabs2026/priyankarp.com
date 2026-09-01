import { Link } from 'react-router'
import { Fade } from '@/components/anim'
import { coreServices } from '@/sections/CoreServices'

/**
 * CapabilitiesGrid — modular card layout for the six services,
 * Stripe-style: non-linear exploration, icon + title + one-liner per card.
 */
export default function CapabilitiesGrid() {
  return (
    <section
      className="bg-[var(--bg-secondary)] px-5 py-24 md:px-10 md:py-32"
      aria-labelledby="capabilities-heading"
    >
      <div className="mx-auto max-w-6xl">
        <Fade className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-[var(--paper-faint)]">Capabilities</p>
            <h2
              id="capabilities-heading"
              className="mt-5 max-w-3xl text-4xl font-bold !leading-[1.08] tracking-[-0.015em] text-[var(--ink)] md:text-6xl"
            >
              One designer. <span className="accent-text">Six disciplines.</span>
            </h2>
          </div>
          <Link to="/services" className="btn-ghost w-fit">
            Explore services <span aria-hidden>→</span>
          </Link>
        </Fade>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {coreServices.map((s, i) => (
            <Fade key={s.title} delay={(i % 3) * 0.07}>
              <Link
                to="/services"
                className="group flex h-full flex-col rounded-2xl border border-[var(--line)] bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--blue-soft)] hover:shadow-[0_18px_44px_-18px_rgba(16,16,24,0.22)] md:p-8"
                aria-label={`${s.title} — services`}
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--brand-subtle)]">
                  <ServiceIcon index={i} />
                </span>
                <h3 className="mt-5 text-xl font-bold !leading-[1.3] text-[var(--ink)]">
                  {s.title}
                </h3>
                <p className="mt-1.5 text-[13px] font-semibold text-[var(--paper-faint)]">
                  {s.sub}
                </p>
                <p className="mt-3 text-sm font-normal !leading-relaxed text-[var(--paper-dim)]">
                  {s.desc}
                </p>
                <span className="accent-text mt-auto pt-5 text-[12px] font-bold">
                  Learn more{' '}
                  <span
                    aria-hidden
                    className="inline-block transition-transform duration-300 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </span>
              </Link>
            </Fade>
          ))}
        </div>
      </div>
    </section>
  )
}

function ServiceIcon({ index }: { index: number }) {
  const common = 'h-5 w-5'
  const stroke = '#1717E8'
  const props = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke,
    strokeWidth: 1.8,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className: common,
    'aria-hidden': true,
  }
  switch (index % 6) {
    case 0: // UX Design — compass
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9" />
          <path d="m15.5 8.5-2 5-5 2 2-5z" />
        </svg>
      )
    case 1: // UI Design — layers
      return (
        <svg {...props}>
          <path d="m12 3 9 5-9 5-9-5z" />
          <path d="m3 13 9 5 9-5" />
        </svg>
      )
    case 2: // Websites — browser
      return (
        <svg {...props}>
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <path d="M3 9h18M7 6.5h.01" />
        </svg>
      )
    case 3: // Digital Products — grid
      return (
        <svg {...props}>
          <rect x="3" y="3" width="8" height="8" rx="1.5" />
          <rect x="13" y="3" width="8" height="8" rx="1.5" />
          <rect x="3" y="13" width="8" height="8" rx="1.5" />
          <rect x="13" y="13" width="8" height="8" rx="1.5" />
        </svg>
      )
    case 4: // Design Systems — nodes
      return (
        <svg {...props}>
          <circle cx="6" cy="6" r="2.5" />
          <circle cx="18" cy="6" r="2.5" />
          <circle cx="12" cy="18" r="2.5" />
          <path d="M8 7.5 10.5 16M16 7.5 13.5 16M8.5 6h7" />
        </svg>
      )
    default: // Design Engineering — code
      return (
        <svg {...props}>
          <path d="m8 8-4 4 4 4M16 8l4 4-4 4M13 5l-2 14" />
        </svg>
      )
  }
}
