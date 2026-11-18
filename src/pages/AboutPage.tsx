import { Link } from 'react-router'
import Layout from '@/sections/Layout'
import HowIWork from '@/sections/home/HowIWork'
import { Reveal } from '@/components/Reveal'
import SectionTag from '@/components/SectionTag'

const journey = [
  {
    n: '01',
    title: 'Graphic design',
    desc: 'Visual communication, typography, composition and brand identity. The fundamentals every later discipline drew on.',
  },
  {
    n: '02',
    title: 'Web design',
    desc: 'Layout, navigation and content structure, learned by shipping websites people actually used.',
  },
  {
    n: '03',
    title: 'Frontend development',
    desc: 'HTML, CSS and responsive implementation. A practical understanding of how design becomes a working product.',
  },
  {
    n: '04',
    title: 'Product design',
    desc: 'Complex workflows, information architecture and enterprise products. The discipline the other three were pointing at.',
  },
]

const domains = [
  'Enterprise & SaaS',
  'Industrial & Manufacturing',
  'Healthcare',
  'Fintech',
  'Product & Technology',
  'Education & Digital Platforms',
]

/**
 * About — the practice presented as evidence: the career progression leads,
 * philosophy is explained through it, and the page closes by making it easy
 * to start a conversation. No promotional claims, no resume padding.
 */
export default function AboutPage() {
  return (
    <Layout>
      {/* 01 — HERO: compact editorial lead, portrait right on a pale-green block */}
      <section className="px-5 md:px-10" aria-labelledby="about-hero">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-10 pb-14 pt-16 md:grid-cols-12 md:gap-16 md:pb-20 md:pt-24">
          <div className="md:col-span-8">
            <Reveal>
              <SectionTag label="About" className="max-w-md" />
            </Reveal>
            <Reveal delay={60}>
              <h1 id="about-hero" className="t-page mt-6 max-w-[18ch] text-[var(--ink)]">
                Twenty years of design experience, applied by the person you actually talk to.
              </h1>
            </Reveal>
            <Reveal delay={120}>
              <p className="t-lede mt-6 max-w-[56ch] text-[var(--text-secondary)]">
                20 years of experience across design, digital and technology. Independent by choice,
                involved in every decision.
              </p>
            </Reveal>
            <Reveal delay={180}>
              <p className="mt-8 border-t border-[var(--border)] pt-5 text-sm font-semibold text-[var(--text-secondary)]">
                <span className="text-[var(--ink)]">Priyankar P</span>, Independent Product Designer
              </p>
            </Reveal>
          </div>
          <div className="md:col-span-4 md:justify-self-end">
            <Reveal delay={140}>
              <div className="rounded-[var(--r-xl)] bg-[var(--pale)] p-4">
                <img
                  src="/priyankar-portrait.jpg"
                  alt="Priyankar P, independent product designer"
                  width="640"
                  height="963"
                  loading="eager"
                  className="w-full max-w-[240px] rounded-[var(--r-md)] grayscale transition-[filter] duration-500 hover:grayscale-0"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 02 — THE STORY: career as evidence */}
      <section className="px-5 py-14 md:px-10 md:py-20" aria-labelledby="story-heading">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-10 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-5">
            <Reveal>
              <SectionTag label="The story" />
            </Reveal>
            <Reveal delay={60}>
              <h2 id="story-heading" className="t-sec mt-6 text-[var(--ink)]">
                Twenty years of learning how design works across different disciplines.
              </h2>
            </Reveal>
          </div>
          <div className="md:col-span-7">
            <Reveal delay={100}>
              <div className="max-w-2xl space-y-5 text-base leading-relaxed text-[var(--text-secondary)]">
                <p>
                  I’m Priyankar, an independent product designer with 20 years of professional experience
                  spanning graphic design, web design, frontend development and digital product design.
                </p>
                <p>
                  Each discipline taught something the others couldn’t. Graphic design taught visual
                  communication and typography. Web design taught structure and navigation. Frontend
                  development taught what it costs to build a design decision. Product design is where
                  all of it comes together.
                </p>
                <p>
                  That combination means I understand design beyond how an interface looks, including
                  how people use it and how development teams build it. Today, my focus is on product
                  design, enterprise UX and SaaS platforms.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 03 — THE PROGRESSION: numbered, with what each stage contributed */}
      <section className="bg-[var(--bg-dark)] px-5 py-14 text-[var(--on-dark)] md:px-10 md:py-20" aria-labelledby="journey-heading">
        <div className="mx-auto max-w-[1360px]">
          <Reveal>
            <SectionTag onDark label="The progression" className="max-w-md" />
          </Reveal>
          <Reveal delay={60}>
            <h2 id="journey-heading" className="t-sec mt-6 max-w-2xl text-[#e6f4ee]">
              Four disciplines, learned in order. Each one is still in the work.
            </h2>
          </Reveal>
          <ol className="mt-10 border-t border-[var(--on-dark-line)]">
            {journey.map((j, i) => (
              <Reveal as="li" key={j.n} delay={i * 50} className="border-b border-[var(--on-dark-line)]">
                <div className="grid grid-cols-1 gap-1 py-6 md:grid-cols-12 md:items-baseline md:gap-8">
                  <span aria-hidden className="text-sm font-semibold tracking-[0.12em] text-[var(--brand-on-dark)] md:col-span-2">
                    {j.n}
                  </span>
                  <div className="md:col-span-4">
                    <h3 className="text-lg font-semibold tracking-[-0.01em]">{j.title}</h3>
                  </div>
                  <p className="text-[15px] leading-relaxed text-[var(--on-dark-dim)] md:col-span-6">{j.desc}</p>
                </div>
              </Reveal>
            ))}
          </ol>
          <Reveal delay={160}>
            <p className="mt-8 max-w-2xl text-[15px] leading-relaxed text-[var(--on-dark-dim)]">
              The order matters. Each stage built on the last, which is why the work today accounts for
              visual quality, usability and build cost at the same time.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 04 — DOMAINS: quiet evidence row */}
      <section className="px-5 py-14 md:px-10 md:py-20" aria-labelledby="domains-heading">
        <div className="mx-auto max-w-[1360px]">
          <Reveal>
            <SectionTag label="Domains" className="max-w-md" />
          </Reveal>
          <Reveal delay={60}>
            <h2 id="domains-heading" className="t-sec mt-6 max-w-3xl text-[var(--ink)]">
              Design experience across different business environments.
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <ul className="mt-10 grid max-w-4xl grid-cols-1 gap-x-10 border-t border-[var(--border)] sm:grid-cols-2">
              {domains.map((d) => (
                <li
                  key={d}
                  className="border-b border-[var(--border)] py-4 text-[15px] font-semibold text-[var(--ink)]"
                >
                  {d}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* 05 — PROCESS: the four steps, on About per the site-structure brief */}
      <HowIWork />

      {/* 06 — WORKING TOGETHER: make it easy to start */}
      <section className="px-5 py-14 md:px-10 md:py-20" aria-labelledby="about-cta-heading">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-10 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-7">
            <Reveal>
              <SectionTag label="Working together" />
            </Reveal>
            <Reveal delay={60}>
              <h2 id="about-cta-heading" className="t-sec mt-6 max-w-xl text-[var(--ink)]">
                Have a product problem worth solving?
              </h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--text-secondary)]">
                If your product is hard to use or hard to explain, tell me what it does and where it breaks.
              </p>
            </Reveal>
            <Reveal delay={160}>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link to="/work" className="u-link inline-flex items-center gap-2 text-[0.95rem] font-semibold text-[var(--ink)]">
                  See the work
                </Link>
              </div>
            </Reveal>
          </div>
          <div className="md:col-span-5">
            <Reveal delay={120}>
              <p className="text-[15px] font-semibold text-[var(--ink)]">What starting looks like</p>
              <ul className="mt-4 border-t border-[var(--border)]">
                {[
                  'A short call about your product and what’s not working.',
                  'A written scope with deliverables, timeline and price, before anything starts.',
                  'Direct work with the person who designed it, start to finish.',
                ].map((s) => (
                  <li key={s} className="flex items-baseline gap-3 border-b border-[var(--border)] py-3.5 text-[15px] text-[var(--text-secondary)]">
                    <span className="text-[var(--brand-text)]" aria-hidden>/</span>
                    {s}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>
    </Layout>
  )
}
