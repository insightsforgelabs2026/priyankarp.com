import { Link } from 'react-router'
import Layout from '@/sections/Layout'
import { Reveal } from '@/components/Reveal'
import { Rollover } from '@/components/Rollover'

const journey = [
  ['Graphic design', 'visual communication, typography and brand identity'],
  ['Web design', 'layout, navigation and content structure'],
  ['Frontend development', 'HTML, CSS and how design becomes a working product'],
  ['Product design', 'complex workflows, enterprise products and AI experiences'],
]

const domains = [
  'Enterprise & SaaS',
  'Industrial & Manufacturing',
  'Healthcare',
  'Fintech',
  'AI & Technology',
  'Education & Digital Platforms',
]

const philosophy = [
  'Understand before designing.',
  'Make complexity easier to understand.',
  'Design for real people.',
  'Consider the technology.',
  'Focus on what matters.',
]

/**
 * About — condensed editorial page: hero, story, journey, domains,
 * philosophy, final CTA. Every section earns its place; no repetition.
 */
export default function AboutPage() {
  return (
    <Layout>
      {/* 01 — HERO: compact, typography-led, portrait on the right */}
      <section className="relative overflow-hidden bg-[var(--bg-dark)] px-5 text-[var(--on-dark)] md:px-10" aria-labelledby="about-hero">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-10 pb-14 pt-20 md:grid-cols-12 md:gap-16 md:pb-20 md:pt-28">
          <div className="md:col-span-8">
            <Reveal>
              <p className="t-meta text-[var(--brand-on-dark)]">About the studio</p>
            </Reveal>
            <Reveal delay={60}>
              <h1 id="about-hero" className="t-page mt-6 max-w-[18ch]">
                Experienced design thinking, without the layers.
              </h1>
            </Reveal>
            <Reveal delay={120}>
              <p className="t-lede mt-6 max-w-[56ch] text-[var(--on-dark-dim)]">
                20 years of experience across design, digital and technology. Independent by choice,
                involved in every decision.
              </p>
            </Reveal>
            <Reveal delay={180}>
              <p className="t-meta mt-8 border-t border-[var(--on-dark-line)] pt-5 text-[var(--on-dark-dim)]">
                <span className="text-[var(--on-dark)]">Priyankar P</span> — Founder & Independent Product Designer
              </p>
            </Reveal>
          </div>
          <div className="md:col-span-4 md:justify-self-end">
            <Reveal delay={140}>
              <img
                src="/priyankar-portrait.jpg"
                alt="Priyankar P — founder and product designer"
                width="640"
                height="963"
                loading="eager"
                className="w-full max-w-[240px] rounded-[var(--r-md)] grayscale transition-[filter] duration-500 hover:grayscale-0"
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* 02 — STORY */}
      <section className="px-5 py-14 md:px-10 md:py-20" aria-labelledby="story-heading">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-10 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-5">
            <Reveal>
              <p className="s-label">The person behind the work</p>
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
                  I have worked on visual communication, websites, responsive interfaces, enterprise
                  software and complex product experiences. This combination allows me to understand
                  design beyond how an interface looks — including how people use it and how development
                  teams build it.
                </p>
                <p>
                  Today, my focus is on product design, enterprise UX, SaaS platforms and AI-powered
                  products.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 03 — JOURNEY, condensed to one line per discipline */}
      <section className="bg-[var(--bg-dark)] px-5 py-14 text-[var(--on-dark)] md:px-10 md:py-20" aria-labelledby="journey-heading">
        <div className="mx-auto max-w-[1360px]">
          <Reveal>
            <p className="s-label !text-[var(--brand-on-dark)]">20 years across design and technology</p>
          </Reveal>
          <Reveal delay={60}>
            <h2 id="journey-heading" className="t-sec mt-6 max-w-2xl">
              Different disciplines. One continuous design journey.
            </h2>
          </Reveal>
          <ol className="mt-10 border-t border-[var(--on-dark-line)]">
            {journey.map(([title, desc], i) => (
              <Reveal as="li" key={title} delay={i * 50} className="border-b border-[var(--on-dark-line)]">
                <div className="grid grid-cols-1 gap-1 py-6 md:grid-cols-12 md:items-baseline md:gap-8">
                  <h3 className="text-lg font-semibold tracking-[-0.01em] md:col-span-4">{title}</h3>
                  <p className="text-[15px] leading-relaxed text-[var(--on-dark-dim)] md:col-span-8">{desc}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* 04 — DOMAINS, compact chips row */}
      <section className="px-5 py-14 md:px-10 md:py-20" aria-labelledby="domains-heading">
        <div className="mx-auto max-w-[1360px]">
          <Reveal>
            <p className="s-label">Domains and experience</p>
          </Reveal>
          <Reveal delay={60}>
            <h2 id="domains-heading" className="t-sec mt-6 max-w-3xl text-[var(--ink)]">
              Design experience across different business environments.
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <ul className="mt-10 flex max-w-3xl flex-wrap gap-2.5">
              {domains.map((d) => (
                <li
                  key={d}
                  className="rounded-[var(--r-md)] border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-semibold text-[var(--ink)]"
                >
                  {d}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* 05 — PHILOSOPHY, condensed to one line per principle */}
      <section className="bg-[var(--bg-dark)] px-5 py-14 text-[var(--on-dark)] md:px-10 md:py-20" aria-labelledby="philosophy-heading">
        <div className="mx-auto max-w-[1360px]">
          <Reveal>
            <p className="s-label !text-[var(--brand-on-dark)]">How I think about design</p>
          </Reveal>
          <Reveal delay={60}>
            <h2 id="philosophy-heading" className="t-sec mt-6 max-w-2xl">
              Good design starts with understanding the problem.
            </h2>
          </Reveal>
          <ul className="mt-10 max-w-3xl border-t border-[var(--on-dark-line)]">
            {philosophy.map((p, i) => (
              <Reveal as="li" key={p} delay={i * 50} className="border-b border-[var(--on-dark-line)]">
                <p className="flex items-baseline gap-5 py-5">
                  <span className="t-meta text-[var(--brand-on-dark)]">{String(i + 1).padStart(2, '0')}</span>
                  <span className="text-lg font-semibold tracking-[-0.01em]">{p}</span>
                </p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* 06 — FINAL CTA */}
      <section className="px-5 py-14 md:px-10 md:py-20" aria-labelledby="about-cta-heading">
        <div className="mx-auto max-w-[1360px]">
          <Reveal>
            <p className="t-meta text-[var(--brand)]">Let’s work together</p>
          </Reveal>
          <Reveal delay={60}>
            <h2 id="about-cta-heading" className="t-sec mt-6 max-w-2xl text-[var(--ink)]">
              Have a product problem worth solving?
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--text-secondary)]">
              Whether you’re building a new product, improving an existing platform or exploring an
              AI-powered experience, let’s discuss what you need.
            </p>
          </Reveal>
          <Reveal delay={160}>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link to="/contact" className="btn">
                <Rollover text="Start a project" />
              </Link>
              <Link to="/work" className="u-link inline-flex items-center gap-2 text-[0.95rem] font-semibold text-[var(--ink)]">
                Explore my work →
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </Layout>
  )
}
