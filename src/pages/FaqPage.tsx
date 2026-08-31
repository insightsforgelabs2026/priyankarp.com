import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { initLenis } from '@/lib/scroll'
import Layout from '@/sections/Layout'
import { Fade } from '@/components/anim'
import { DISPLAY_EMAIL, mailto } from '@/lib/site'
import { faqGroups as groups, type QA } from '@/data/faq'

function Item({ q, a }: QA) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border-t border-[var(--line)] last:border-b">
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-6 py-6 text-left"
      >
        <span className="text-base font-bold text-[var(--ink)] md:text-lg">{q}</span>
        <span
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border text-lg transition-all duration-300 ${
            open
              ? 'rotate-45 border-[var(--blue-soft)] text-[var(--blue-soft)]'
              : 'border-[var(--line)] text-[var(--paper-dim)]'
          }`}
          aria-hidden
        >
          +
        </span>
      </button>
      <div
        className="grid transition-[grid-template-rows] duration-400 ease-out"
        style={{ gridTemplateRows: open ? '1fr' : '0fr' }}
      >
        <div className="overflow-hidden">
          <p className="max-w-3xl pb-7 text-sm font-normal leading-relaxed text-[var(--paper-dim)] md:text-base">
            {a}
          </p>
        </div>
      </div>
    </div>
  )
}

export default function FaqPage() {
  useEffect(() => {
    initLenis()
  }, [])

  return (
    <Layout>
      <section className="bg-[var(--navy)] px-5 pb-14 pt-20 md:px-10 md:pb-16 md:pt-28">
        <div className="mx-auto max-w-6xl">
          <Fade>
            <p className="eyebrow text-[var(--paper-faint)]">FAQ</p>
            <h1 className="mt-6 max-w-4xl text-5xl font-bold leading-[1.08] tracking-[-0.015em] text-[var(--ink)] md:text-7xl">
              Questions, <span className="accent-text">answered honestly.</span>
            </h1>
            <p className="mt-8 max-w-xl text-base font-normal leading-relaxed text-[var(--paper-dim)] md:text-lg">
              The things clients actually ask before starting. If yours isn't
              here, email{' '}
              <a
                href={mailto('Question')}
                className="font-semibold text-[var(--ink)] underline underline-offset-4"
              >
                {DISPLAY_EMAIL}
              </a>{' '}
              — you'll get a straight answer.
            </p>
          </Fade>
        </div>
      </section>

      <section className="bg-[var(--navy)] px-5 pb-24 md:px-10 md:pb-32">
        <div className="mx-auto max-w-6xl">
          {groups.map((g, gi) => (
            <Fade key={g.name} delay={gi * 0.05} className="mt-14 first:mt-0">
              <h2 className="eyebrow text-[var(--paper-faint)]">{g.name}</h2>
              <div className="mt-5">
                {g.items.map((item) => (
                  <Item key={item.q} {...item} />
                ))}
              </div>
            </Fade>
          ))}

          <Fade delay={0.1} className="mt-16 text-center">
            <p className="text-lg font-bold text-[var(--ink)]">Still deciding?</p>
            <Link to="/contact" className="btn-pill mt-6">
              Start a Project <span aria-hidden>→</span>
            </Link>
          </Fade>
        </div>
      </section>
    </Layout>
  )
}
