import { useState } from 'react'
import { Link } from 'react-router'
import { Fade } from '@/components/anim'
import { homeFaqs } from '@/data/faq'

export default function FaqTeaser() {
  const [open, setOpen] = useState(0)

  return (
    <section className="border-t border-[var(--line)] bg-[var(--bg-secondary)] px-5 py-24 md:px-10 md:py-32" aria-labelledby="faq-heading">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <Fade className="md:col-span-4">
            <p className="eyebrow text-[var(--paper-faint)]">FAQ</p>
            <h2
              id="faq-heading"
              className="mt-5 text-4xl font-bold !leading-[1.1] tracking-[-0.015em] text-[var(--ink)] md:text-5xl"
            >
              Questions, <span className="accent-text">answered honestly.</span>
            </h2>
            <p className="mt-5 max-w-sm text-sm font-normal !leading-relaxed text-[var(--paper-dim)] md:text-base">
              The things clients actually ask before starting — no sales
              answers, no hedging.
            </p>
            <Link to="/faq" className="btn-ghost mt-8">
              All questions <span aria-hidden>→</span>
            </Link>
          </Fade>

          <Fade delay={0.08} className="md:col-span-7 md:col-start-6">
            <div className="overflow-hidden rounded-2xl border border-[var(--line)] bg-white">
              {homeFaqs.map((item, i) => {
                const isOpen = open === i
                return (
                  <div key={item.q} className={i > 0 ? 'border-t border-[var(--line)]' : ''}>
                    <button
                      onClick={() => setOpen(isOpen ? -1 : i)}
                      aria-expanded={isOpen}
                      aria-controls={`home-faq-${i}`}
                      className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left transition-colors hover:bg-[var(--bg-secondary)] md:px-8 md:py-6"
                    >
                      <span className={`text-base font-bold md:text-lg ${isOpen ? 'text-[var(--blue)]' : 'text-[var(--ink)]'}`}>
                        {item.q}
                      </span>
                      <span
                        aria-hidden
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border text-lg transition-all duration-300 ${
                          isOpen
                            ? 'rotate-45 border-[var(--blue)] bg-[var(--blue)] text-white'
                            : 'border-[var(--border-strong)] text-[var(--ink)]'
                        }`}
                      >
                        +
                      </span>
                    </button>
                    <div
                      id={`home-faq-${i}`}
                      className="grid transition-[grid-template-rows] duration-300 ease-out"
                      style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}
                    >
                      <div className="overflow-hidden">
                        <p className="max-w-3xl px-6 pb-6 text-sm font-normal !leading-relaxed text-[var(--paper-dim)] md:px-8 md:text-base">
                          {item.a}
                        </p>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </Fade>
        </div>
      </div>
    </section>
  )
}
