import { useState } from 'react'
import { Link } from 'react-router'
import { Reveal } from '@/components/Reveal'
import { services } from '@/data/services'

/**
 * WHAT I DO — core services as an expandable list on the dark band.
 * Each row opens to a short description and the service page link.
 */
export default function Services() {
  const [open, setOpen] = useState(0)
  return (
    <section className="bg-[var(--bg-dark)] px-5 py-20 text-[var(--on-dark)] md:px-10 md:py-32" aria-labelledby="services-heading">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <h2 id="services-heading" className="t-sec max-w-2xl">
            Core services
          </h2>
        </Reveal>
        <div className="mt-14 border-t border-[var(--on-dark-line)]">
          {services.map((s, i) => {
            const expanded = open === i
            return (
              <Reveal key={s.slug} delay={i * 40} className="border-b border-[var(--on-dark-line)]">
                <h3>
                  <button
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={`svc-panel-${i}`}
                    id={`svc-button-${i}`}
                    onClick={() => setOpen(expanded ? -1 : i)}
                    className="group flex w-full items-center justify-between gap-6 py-7 text-left"
                  >
                    <span>
                      <span className="block text-xl font-semibold tracking-[-0.015em] transition-colors group-hover:text-[var(--brand-on-dark)] md:text-2xl">
                        {s.title}
                      </span>
                      <span className="mt-1 block text-[13px] uppercase tracking-[0.08em] text-[var(--on-dark-dim)]">
                        {s.tagline}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--on-dark-line)] text-xl font-light transition-transform duration-300 ${expanded ? 'rotate-45 border-[var(--brand-on-dark)] text-[var(--brand-on-dark)]' : ''}`}
                    >
                      +
                    </span>
                  </button>
                </h3>
                <div
                  id={`svc-panel-${i}`}
                  role="region"
                  aria-labelledby={`svc-button-${i}`}
                  hidden={!expanded}
                  className="pb-8"
                >
                  <p className="max-w-2xl text-[15px] leading-relaxed text-[var(--on-dark-dim)]">{s.sub}</p>
                  <Link
                    to={`/services/${s.slug}`}
                    className="u-link mt-4 inline-block text-sm font-semibold text-[var(--brand-on-dark)]"
                  >
                    Explore {s.title} →
                  </Link>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
