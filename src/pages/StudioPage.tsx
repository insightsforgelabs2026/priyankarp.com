import { useEffect } from 'react'
import { initLenis } from '@/lib/scroll'
import Cursor from '@/sections/Cursor'
import Layout from '@/sections/Layout'
import Why from '@/sections/Why'
import { Fade } from '@/components/anim'
import { mailto } from '@/lib/site'

const principles = [
  {
    n: '01',
    title: 'Senior-only, always',
    desc: 'Big agencies sell you the senior team and staff you with the junior one. Here the person you brief is the person who researches, designs, tests and delivers.',
  },
  {
    n: '02',
    title: 'Small on purpose',
    desc: 'One engagement at a time, a handful of clients a year. Focus is the product — the studio stays deliberately small so the work stays deliberately good.',
  },
  {
    n: '03',
    title: 'Systems over screens',
    desc: 'Screens get redesigned; systems compound. Every engagement ends with documentation, tokens and components your team keeps building on.',
  },
  {
    n: '04',
    title: 'Evidence over opinion',
    desc: 'Twenty years of pattern recognition, applied through research and testing — taste informed by data, never the other way around.',
  },
]

const timeline = [
  { year: '2006', event: 'Begins designing interfaces — the era of skeuomorphism and 960 grids' },
  { year: '2010s', event: 'Agency years — brand, web and product work across startups and studios' },
  { year: '2016', event: 'Moves deep into product UX — design systems, research ops, scale-ups' },
  { year: '2025', event: 'Founds Priyankar P — Design Studio — independent, senior-only, UX-focused' },
  { year: '2026', event: 'Shipping brand, UX and websites for DawnPulse and Framework First' },
]

export default function StudioPage() {
  useEffect(() => {
    initLenis()
  }, [])

  return (
    <>
      <Cursor />
      <Layout>
        {/* hero */}
        <section className="cosmos relative overflow-hidden px-5 py-24 md:px-10 md:py-32">
          <div className="relative z-10 mx-auto max-w-6xl">
            <Fade>
              <p className="font-mono2 text-[11px] uppercase tracking-[0.14em] text-[var(--violet)]">
                The studio
              </p>
              <h1 className="mt-6 max-w-4xl text-5xl font-extralight leading-[1.08] tracking-[-0.015em] text-white md:text-8xl">
                One designer.
                <br />
                Twenty years of{' '}
                <span className="grad-text font-light">pattern recognition.</span>
              </h1>
              <p className="mt-8 max-w-xl text-base font-light leading-relaxed text-[var(--paper-dim)] md:text-lg">
                Priyankar P — Design Studio is the independent practice of its
                founder, a principal product & UX designer who has spent two decades
                turning ambiguous problems into interfaces that feel obvious in
                hindsight.
              </p>
            </Fade>
          </div>
        </section>

        {/* founder card + principles */}
        <section className="bg-[var(--lav)] px-5 py-20 text-[var(--ink)] md:px-10 md:py-28">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-14 md:grid-cols-12">
            <Fade className="md:col-span-4">
              <div className="rounded-2xl border border-[var(--light-line)] bg-white/60 p-8 md:sticky md:top-32">
                <img src="/logo-blue.png" alt="PRP" className="h-20 w-auto" />
                <div className="mt-6 border-t border-[var(--light-line)] pt-6">
                  <p className="font-mono2 text-[10px] uppercase tracking-[0.12em] text-[var(--lav-dim)]">
                    Founder & Principal Designer
                  </p>
                  <p className="mt-2 text-2xl font-light">Priyankar P</p>
                  <p className="mt-1 text-sm font-light text-[var(--lav-dim)]">
                    Product & UX — 20 years
                  </p>
                  <a
                    href={mailto('Hello')}
                    className="mt-5 inline-block text-sm font-light text-[var(--blue)] underline-offset-4 hover:underline"
                  >
                    hello@priyankarp.com
                  </a>
                </div>
              </div>
            </Fade>
            <div className="md:col-span-7 md:col-start-6">
              <Fade>
                <p className="font-mono2 text-[11px] uppercase tracking-[0.14em] text-[var(--blue)]">
                  Operating principles
                </p>
              </Fade>
              <div className="mt-8">
                {principles.map((p, i) => (
                  <Fade key={p.n} delay={i * 0.06}>
                    <div className="grid grid-cols-12 gap-4 border-t border-[var(--light-line)] py-7 last:border-b">
                      <span className="col-span-2 font-mono2 text-[11px] text-[var(--blue)] md:col-span-1">
                        {p.n}
                      </span>
                      <h3 className="col-span-10 text-xl font-light md:col-span-4 md:text-2xl">
                        {p.title}
                      </h3>
                      <p className="col-span-10 col-start-3 text-sm font-light leading-relaxed text-[var(--lav-dim)] md:col-span-7 md:col-start-6">
                        {p.desc}
                      </p>
                    </div>
                  </Fade>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* timeline */}
        <section className="bg-[var(--navy)] px-5 py-20 md:px-10 md:py-28">
          <div className="mx-auto max-w-6xl">
            <Fade>
              <p className="font-mono2 text-[11px] uppercase tracking-[0.14em] text-[var(--violet)]">
                The road here
              </p>
              <h2 className="mt-5 text-4xl font-extralight tracking-[-0.01em] text-white md:text-6xl">
                Two decades, <span className="grad-text font-light">distilled.</span>
              </h2>
            </Fade>
            <div className="mt-14">
              {timeline.map((t, i) => (
                <Fade key={t.year} delay={i * 0.05}>
                  <div className="grid grid-cols-12 gap-4 border-t border-[var(--line)] py-6 last:border-b">
                    <span className="grad-text col-span-4 font-mono2 text-sm md:col-span-2">
                      {t.year}
                    </span>
                    <p className="col-span-8 text-sm font-light leading-relaxed text-[var(--paper-dim)] md:col-span-8 md:text-base">
                      {t.event}
                    </p>
                  </div>
                </Fade>
              ))}
            </div>
          </div>
        </section>

        <Why />
      </Layout>
    </>
  )
}
