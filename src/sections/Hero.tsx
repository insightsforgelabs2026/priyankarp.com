import { useEffect, useRef } from 'react'
import { Link } from 'react-router'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import GradientPlanes from '@/sections/GradientPlanes'
import { projects } from '@/data/projects'

gsap.registerPlugin(ScrollTrigger)

export default function Hero({ started = true }: { started?: boolean }) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!started) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const ctx = gsap.context(() => {
      if (!reduced) {
        const tl = gsap.timeline({ delay: 0.1 })
        tl.to('.hero-line > span', {
          y: 0,
          duration: 1.1,
          ease: 'power4.out',
          stagger: 0.12,
        }).fromTo(
          '.hero-fade',
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.08 },
          '-=0.65'
        )
        // stat count-up
        ref.current?.querySelectorAll<HTMLElement>('.stat-num').forEach((el) => {
          const target = Number(el.dataset.n || '0')
          const suffix = el.dataset.suffix || ''
          const obj = { v: 0 }
          gsap.to(obj, {
            v: target,
            duration: 1.4,
            delay: 0.9,
            ease: 'power2.out',
            onUpdate: () => {
              el.textContent = `${Math.round(obj.v)}${suffix}`
            },
          })
        })
        gsap.to('.hero-drift', {
          yPercent: -14,
          opacity: 0.25,
          ease: 'none',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
          },
        })
        gsap.to('.hero-grid', {
          yPercent: 18,
          ease: 'none',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
          },
        })
      }
    }, ref)
    return () => ctx.revert()
  }, [started])

  return (
    <section ref={ref} className="relative overflow-hidden bg-[var(--navy)]">
      {/* geometric banner — drifts slower than content for depth */}
      <div aria-hidden className="hero-grid pointer-events-none absolute inset-0">
        <GradientPlanes accent className="h-full w-full opacity-60 md:opacity-100" />
      </div>
      <div className="hero-drift relative z-10 mx-auto flex min-h-[92svh] max-w-7xl flex-col justify-center px-5 pb-16 pt-16 md:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-8">
            <p className="hero-fade sec-marker accent-text opacity-0">
              Independent UX &amp; Product Design Studio
            </p>
            <h1 className="mt-8 text-[2.9rem] font-extrabold !leading-[1.04] tracking-[-0.03em] text-[var(--ink)] sm:text-7xl lg:text-[4.6rem] xl:text-[5.2rem]">
              <span className="hero-line mask-line">
                <span>We solve complex</span>
              </span>
              <span className="hero-line mask-line">
                <span>digital product</span>
              </span>
              <span className="hero-line mask-line">
                <span>
                  <span className="accent-text draw-line">problems.</span>
                </span>
              </span>
            </h1>
            <p className="hero-fade mt-9 max-w-xl text-base font-normal !leading-relaxed text-[var(--paper-dim)] opacity-0 md:text-lg">
              We help ambitious teams simplify complex workflows, improve
              usability and turn product challenges into clear, scalable
              digital experiences.
            </p>
            <div className="hero-fade mt-10 flex flex-col gap-3 opacity-0 sm:flex-row sm:items-center sm:gap-4">
              <Link to="/contact" className="btn-pill justify-center">
                Start a Project <span aria-hidden>→</span>
              </Link>
              <Link to="/work" className="btn-ghost justify-center">
                View our work <span aria-hidden>→</span>
              </Link>
            </div>
          </div>

          {/* work index — the proof, right on the front door */}
          <div className="hero-fade opacity-0 lg:col-span-4 lg:pt-14">
            <p className="eyebrow text-[var(--paper-faint)]">Selected work</p>
            <ul className="rule-list mt-5 border-b border-[var(--border)]">
              {projects.map((p, i) => (
                <li key={p.slug}>
                  <Link
                    to={`/work/${p.slug}`}
                    className="row-hover group -mx-3 flex items-baseline gap-5 px-3 py-5"
                  >
                    <span className="index-num text-3xl text-[var(--ink)] group-hover:text-white md:text-4xl">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="flex-1">
                      <span className="block text-[15px] font-extrabold tracking-[-0.01em]">
                        {p.name}
                      </span>
                      <span className="row-hover-dim mt-1 block text-[12.5px] font-medium text-[var(--paper-dim)]">
                        {p.category}
                      </span>
                    </span>
                    <span aria-hidden className="text-lg font-bold text-[var(--blue)] group-hover:text-white">
                      →
                    </span>
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/contact"
                  className="row-hover group -mx-3 flex items-baseline gap-5 px-3 py-5"
                >
                  <span className="index-num text-3xl text-[var(--border-strong)] group-hover:text-white md:text-4xl">
                    03
                  </span>
                  <span className="flex-1">
                    <span className="block text-[15px] font-extrabold tracking-[-0.01em]">
                      Your project
                    </span>
                    <span className="row-hover-dim mt-1 block text-[12.5px] font-medium text-[var(--paper-dim)]">
                      The third case study
                    </span>
                  </span>
                  <span aria-hidden className="text-lg font-bold text-[var(--blue)] group-hover:text-white">
                    →
                  </span>
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* credibility strip — ruled columns, no boxes */}
        <dl className="hero-fade mt-16 grid max-w-3xl grid-cols-1 gap-y-8 border-t border-[var(--border)] pt-8 opacity-0 sm:grid-cols-3 sm:gap-y-0 lg:mt-14">
          {[
            { n: 20, suffix: '', label: 'years designing for the web & products' },
            { n: 10, suffix: '+', label: 'years — UX / Product Design' },
            { n: 10, suffix: '+', label: 'years — Web Design / Front-end' },
          ].map((s, i) => (
            <div
              key={s.label}
              className={i > 0 ? 'sm:border-l sm:border-[var(--border)] sm:pl-8' : 'sm:pr-8'}
            >
              <dt className="sr-only">{s.label}</dt>
              <dd className="text-4xl font-extrabold !leading-none tracking-[-0.03em] text-[var(--ink)] md:text-5xl">
                <span className="stat-num" data-n={s.n} data-suffix={s.suffix}>
                  0{s.suffix}
                </span>
              </dd>
              <dd className="mt-3 text-[13px] font-medium text-[var(--paper-dim)]">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>

    </section>
  )
}
