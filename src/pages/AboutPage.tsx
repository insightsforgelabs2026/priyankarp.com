import { Link } from 'react-router'
import Layout from '@/sections/Layout'
import { Reveal } from '@/components/Reveal'
import { Rollover } from '@/components/Rollover'

const journey = [
  {
    n: '01',
    title: 'Graphic Design',
    sub: 'Building the fundamentals.',
    desc: 'My early experience in graphic design developed my understanding of visual communication, typography, composition and brand identity.',
  },
  {
    n: '02',
    title: 'Web Design',
    sub: 'Moving from visual communication to digital experiences.',
    desc: 'Working on websites helped me understand layout, navigation, content structure and how people interact with digital interfaces.',
  },
  {
    n: '03',
    title: 'Frontend Development',
    sub: 'Understanding how design becomes a working product.',
    desc: 'My frontend experience gave me a practical understanding of HTML, CSS, responsive implementation and the relationship between design and development.',
  },
  {
    n: '04',
    title: 'Product Design',
    sub: 'Bringing everything together.',
    desc: 'My work evolved towards user experience and product design, focusing on complex workflows, information architecture, interaction design, enterprise products and AI experiences.',
  },
]

const domains = [
  ['01', 'Enterprise & SaaS', 'Complex workflows, business applications, dashboards and productivity platforms.'],
  ['02', 'Industrial & Manufacturing', 'Operational interfaces, monitoring systems and information-heavy applications.'],
  ['03', 'Healthcare', 'Digital experiences designed around information clarity and usability.'],
  ['04', 'Fintech', 'Structured interfaces for data, transactions and financial workflows.'],
  ['05', 'AI & Technology', 'AI-powered products, intelligent workflows and human-AI interactions.'],
  ['06', 'Education & Digital Platforms', 'Learning experiences, structured content and digital platforms.'],
]

const philosophy = [
  ['01', 'Understand before designing.', 'A request for a new screen doesn’t always reveal the actual problem. I look at the user, the workflow and the business context first.'],
  ['02', 'Make complexity easier to understand.', 'Complex products need clear information, logical navigation and predictable interactions.'],
  ['03', 'Design for real people.', 'Interfaces should support the way people work, think and make decisions.'],
  ['04', 'Consider the technology.', 'A design should be practical to build, maintain and improve. I consider implementation requirements throughout the design process.'],
  ['05', 'Focus on what matters.', 'Not every problem needs a complete redesign. I prioritise the changes that make a meaningful difference.'],
]

const responsibilities = [
  'Understanding your business and users.',
  'Defining the design direction.',
  'Creating the user experience.',
  'Designing the interface.',
  'Preparing organised design documentation.',
  'Collaborating with development teams.',
]

/**
 * About — brief "# ABOUT PRIYANKAR P": hero, story, journey, industry
 * experience, philosophy, how I work, design & technology, final CTA.
 * Typography-led throughout; the portrait is the only image.
 */
export default function AboutPage() {
  return (
    <Layout>
      {/* 01 — HERO */}
      <section className="relative overflow-hidden bg-[var(--bg-dark)] px-5 text-[var(--on-dark)] md:px-10" aria-labelledby="about-hero">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-12 pb-20 pt-24 md:grid-cols-12 md:gap-16 md:pb-32 md:pt-36">
          <div className="md:col-span-8">
            <Reveal>
              <p className="t-meta text-[var(--brand-on-dark)]">About the studio</p>
            </Reveal>
            <Reveal delay={60}>
              <h1 id="about-hero" className="t-page mt-7 max-w-[16ch]">
                Experienced design thinking, without the layers.
              </h1>
            </Reveal>
            <Reveal delay={120}>
              <p className="t-lede mt-8 max-w-[56ch] text-[var(--on-dark-dim)]">
                20 years of experience across design, digital and technology. Independent by choice,
                involved in every decision.
              </p>
              <p className="mt-5 max-w-[56ch] text-[15px] leading-relaxed text-[var(--on-dark-dim)]">
                I’m Priyankar. I work directly with businesses to design digital products, simplify
                complex experiences and solve real user problems.
              </p>
            </Reveal>
            <Reveal delay={180}>
              <p className="t-meta mt-10 border-t border-[var(--on-dark-line)] pt-6 text-[var(--on-dark-dim)]">
                <span className="text-[var(--on-dark)]">Priyankar P</span> — Founder & Independent Product Designer
              </p>
            </Reveal>
          </div>
          <div className="md:col-span-4">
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

      {/* 02 — MY STORY */}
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
                  My career has taken me across different industries, technologies and types of digital
                  products. Each stage has shaped how I approach design today.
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
                <p>
                  I bring the experience of working across disciplines into every project, with direct
                  involvement from the initial problem to the final design.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 03 — MY JOURNEY */}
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
          <ol className="mt-12 border-t border-[var(--on-dark-line)]">
            {journey.map((j, i) => (
              <Reveal as="li" key={j.n} delay={i * 60} className="border-b border-[var(--on-dark-line)]">
                <div className="grid grid-cols-1 gap-2 py-8 md:grid-cols-12 md:items-baseline md:gap-8 md:py-10">
                  <div className="flex items-baseline gap-5 md:col-span-4">
                    <span className="t-meta text-[var(--brand-on-dark)]">{j.n}</span>
                    <h3 className="t-sub">{j.title}</h3>
                  </div>
                  <div className="md:col-span-8">
                    <p className="text-[15px] font-semibold text-[var(--on-dark)]">{j.sub}</p>
                    <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-[var(--on-dark-dim)]">{j.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* 04 — INDUSTRY EXPERIENCE */}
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
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">
              Working across different domains has helped me understand that every product has its own
              users, constraints and business challenges. My experience includes:
            </p>
          </Reveal>
          <div className="mt-12 grid grid-cols-1 gap-px border border-[var(--border)] bg-[var(--border)] sm:grid-cols-2 lg:grid-cols-3">
            {domains.map(([n, name, desc], i) => (
              <Reveal key={n} delay={i * 40} className="bg-[var(--bg)] p-7 md:p-9">
                <p className="t-meta text-[var(--brand)]">{n}</p>
                <h3 className="mt-3 text-lg font-semibold tracking-[-0.01em] text-[var(--ink)] md:text-xl">{name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">{desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 05 — DESIGN PHILOSOPHY */}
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
          <ol className="mt-12 border-t border-[var(--on-dark-line)]">
            {philosophy.map(([n, title, desc], i) => (
              <Reveal as="li" key={n} delay={i * 60} className="border-b border-[var(--on-dark-line)]">
                <div className="grid grid-cols-1 gap-2 py-8 md:grid-cols-12 md:items-baseline md:gap-8">
                  <div className="flex items-baseline gap-5 md:col-span-6">
                    <span className="t-meta text-[var(--brand-on-dark)]">{n}</span>
                    <h3 className="t-sub">{title}</h3>
                  </div>
                  <p className="max-w-xl text-base leading-relaxed text-[var(--on-dark-dim)] md:col-span-6">{desc}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* 06 — HOW I WORK */}
      <section className="px-5 py-14 md:px-10 md:py-20" aria-labelledby="how-heading">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-10 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-5">
            <Reveal>
              <p className="s-label">An independent way of working</p>
            </Reveal>
            <Reveal delay={60}>
              <h2 id="how-heading" className="t-sec mt-6 text-[var(--ink)]">
                Direct collaboration. Personal responsibility.
              </h2>
            </Reveal>
          </div>
          <div className="md:col-span-7">
            <Reveal delay={100}>
              <div className="max-w-2xl space-y-5 text-base leading-relaxed text-[var(--text-secondary)]">
                <p>
                  I’m an independent designer. That means you work directly with the person responsible
                  for understanding your product, shaping the design direction and delivering the work.
                </p>
                <p>
                  There are no unnecessary handoffs between account managers, project managers and
                  designers.
                </p>
              </div>
            </Reveal>
            <Reveal delay={140}>
              <p className="mt-8 max-w-2xl text-[15px] font-semibold text-[var(--ink)]">
                I take direct responsibility for:
              </p>
              <ul className="mt-4 max-w-2xl border-t border-[var(--border)]">
                {responsibilities.map((r) => (
                  <li key={r} className="flex items-baseline gap-3 border-b border-[var(--border)] py-3.5 text-[15px] text-[var(--text-secondary)]">
                    <span className="text-[var(--brand)]" aria-hidden>→</span>
                    {r}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={180}>
              <p className="mt-8 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">
                I work with a focused approach, taking on engagements where I can contribute meaningfully.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 07 — DESIGN AND TECHNOLOGY */}
      <section className="bg-[var(--surface)] px-5 py-14 md:px-10 md:py-20" aria-labelledby="tech-heading">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-10 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-5">
            <Reveal>
              <p className="s-label">Beyond the interface</p>
            </Reveal>
            <Reveal delay={60}>
              <h2 id="tech-heading" className="t-sec mt-6 text-[var(--ink)]">
                Design decisions should work in the real world.
              </h2>
            </Reveal>
          </div>
          <div className="md:col-span-7">
            <Reveal delay={100}>
              <div className="max-w-2xl space-y-5 text-base leading-relaxed text-[var(--text-secondary)]">
                <p>
                  My experience across design and frontend development influences how I approach digital
                  products.
                </p>
                <p>
                  I consider visual quality, usability, responsive behaviour, accessibility, component
                  structure and implementation requirements.
                </p>
                <p>
                  This helps me create designs that are clear for users and practical for engineering
                  teams.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 08 — FINAL CTA */}
      <section className="bg-[var(--bg-dark)] px-5 py-16 text-[var(--on-dark)] md:px-10 md:py-24" aria-labelledby="about-cta-heading">
        <div className="mx-auto max-w-[1360px]">
          <Reveal>
            <p className="t-meta text-[var(--brand-on-dark)]">Let’s work together</p>
          </Reveal>
          <Reveal delay={60}>
            <h2 id="about-cta-heading" className="t-sec mt-6 max-w-2xl">
              Have a product problem worth solving?
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="t-lede mt-6 max-w-2xl text-[var(--on-dark-dim)]">
              Whether you’re building a new product, improving an existing platform or exploring an
              AI-powered experience, let’s discuss what you need.
            </p>
          </Reveal>
          <Reveal delay={160}>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link to="/contact" className="btn">
                <Rollover text="Start a project" />
              </Link>
              <Link to="/work" className="u-link inline-flex items-center gap-2 text-[0.95rem] font-semibold text-[var(--on-dark)]">
                Explore my work →
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </Layout>
  )
}
