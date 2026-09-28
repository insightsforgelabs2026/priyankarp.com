import { Link } from 'react-router'
import Layout from '@/sections/Layout'
import MeshBackground from '@/components/MeshBackground'
import { Reveal } from '@/components/Reveal'
import { projects } from '@/data/projects'
import { industries } from '@/data/industries'

/** Step chain — horizontal steps with arrows. */
function Steps({ steps, dark = false, large = false }: { steps: string[]; dark?: boolean; large?: boolean }) {
  return (
    <ol className="flex flex-wrap items-center gap-x-3 gap-y-2">
      {steps.map((step, i) => (
        <li key={step} className="flex items-center gap-3">
          <span
            className={`t-meta border px-3 ${large ? 'py-2.5' : 'py-1.5'} ${
              dark
                ? 'border-[var(--on-dark-line)] text-[var(--on-dark)]'
                : 'border-[var(--border-strong)] text-[var(--ink)]'
            }`}
          >
            {step}
          </span>
          {i < steps.length - 1 && (
            <span className={dark ? 'text-[var(--brand-on-dark)]' : 'text-[var(--brand)]'} aria-hidden>
              →
            </span>
          )}
        </li>
      ))}
    </ol>
  )
}

/**
 * About — a 20+ year design career distilled into a clear story:
 * experience → breadth → thinking → execution → trust → enquiry.
 */
export default function AboutPage() {
  return (
    <Layout>
      {/* 01 — HERO */}
      <section className="relative px-5 text-[var(--on-dark)] md:px-10" aria-labelledby="about-hero">
        <MeshBackground />
        <div className="relative mx-auto max-w-[1440px] pb-16 pt-16 md:pb-24 md:pt-24">
          <Reveal>
            <p className="t-meta text-[var(--on-dark-dim)]">
              <span className="text-[var(--brand-on-dark)]">About</span>
            </p>
          </Reveal>
          <Reveal delay={60}>
            <h1 id="about-hero" className="t-page mt-5 max-w-3xl">
              20+ years of designing through change.
            </h1>
          </Reveal>
          <Reveal delay={120}>
            <p className="t-lede mt-6 max-w-2xl text-[var(--on-dark-dim)]">
              From websites and digital products to enterprise systems, SaaS and AI experiences, I’ve spent two
              decades turning complex problems into clearer experiences.
            </p>
          </Reveal>
          <Reveal delay={180}>
            <p className="t-meta mt-6 text-[var(--on-dark-dim)]">
              Priyankar P — Senior Product Designer · UX Strategist · Founder
            </p>
          </Reveal>
          <Reveal delay={240}>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link to="/contact" className="btn">
                Start a Project →
              </Link>
              <Link
                to="/work"
                className="inline-flex items-center gap-2 rounded-xl border-[1.5px] border-[var(--on-dark-line)] px-6 py-3 text-[0.92rem] font-bold text-[var(--on-dark)] transition-colors hover:border-[var(--on-dark)] hover:bg-white/5 active:translate-y-px"
              >
                View Work →
              </Link>
            </div>
          </Reveal>
          {/* Visual career timeline, not a résumé */}
          <Reveal delay={300}>
            <div className="mt-14 border-t border-[var(--on-dark-line)] pt-8">
              <Steps dark large steps={['2000s', 'Web', 'Mobile', 'SaaS', 'Enterprise', 'AI', 'Now']} />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 02 — THE STORY */}
      <section className="px-5 py-14 md:px-10 md:py-24" aria-labelledby="story-heading">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-5">
            <Reveal>
              <p className="s-label">The story</p>
            </Reveal>
            <Reveal delay={60}>
              <h2 id="story-heading" className="t-sec mt-6 text-[var(--ink)]">
                I’ve worked through several generations of digital products.
              </h2>
            </Reveal>
          </div>
          <div className="md:col-span-7">
            <Reveal delay={100}>
              <div className="max-w-2xl space-y-5 text-base leading-relaxed text-[var(--text-secondary)]">
                <p>
                  I started when digital experiences were very different from what they are today. Over the years,
                  the tools changed, platforms changed and technology changed.
                </p>
                <p className="text-lg font-bold text-[var(--ink)]">The fundamentals didn’t.</p>
              </div>
            </Reveal>
            <Reveal delay={160}>
              <ul className="mt-8 max-w-2xl space-y-3">
                {['Understand the problem.', 'Understand the people.', 'Simplify the complexity.', 'Design what matters.'].map(
                  (line) => (
                    <li
                      key={line}
                      className="flex items-baseline gap-3 border-b border-[var(--border)] pb-3 text-xl font-extrabold tracking-[-0.01em] text-[var(--ink)]"
                    >
                      <span className="text-[var(--brand)]" aria-hidden>
                        →
                      </span>
                      {line}
                    </li>
                  ),
                )}
              </ul>
            </Reveal>
            <Reveal delay={220}>
              <div className="mt-10">
                <Steps steps={['Web', 'Mobile', 'Enterprise', 'SaaS', 'AI']} />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 03 — EXPERIENCE ACROSS DOMAINS */}
      <section className="bg-[var(--bg-dark)] px-5 py-14 text-[var(--on-dark)] md:px-10 md:py-24" aria-labelledby="domains-heading">
        <div className="mx-auto max-w-[1440px]">
          <Reveal>
            <p className="s-label !text-[var(--brand-on-dark)]">Experience across domains</p>
          </Reveal>
          <Reveal delay={60}>
            <h2 id="domains-heading" className="t-sec mt-6 max-w-3xl">
              Different industries. The same design challenge: make complexity understandable.
            </h2>
          </Reveal>
          <div className="mt-12 grid grid-cols-2 gap-px bg-[var(--on-dark-line)] sm:grid-cols-3 lg:grid-cols-4">
            {industries.map((ind, i) => (
              <Reveal key={ind.name} delay={i * 40} className="bg-[var(--bg-dark)] p-7 md:p-9">
                <h3 className="text-lg font-extrabold tracking-[-0.01em] md:text-xl">{ind.name}</h3>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 04 — WHAT 20+ YEARS TAUGHT ME */}
      <section className="px-5 py-14 md:px-10 md:py-24" aria-labelledby="lessons-heading">
        <div className="mx-auto max-w-[1440px]">
          <Reveal>
            <p className="s-label">What 20+ years taught me</p>
          </Reveal>
          <Reveal delay={60}>
            <h2 id="lessons-heading" className="t-sec mt-6 max-w-2xl text-[var(--ink)]">
              Experience changes how you solve problems.
            </h2>
          </Reveal>
          <ol className="mt-12 border-t border-[var(--border)]">
            {[
              'I question the problem before designing the solution.',
              'I simplify before adding features.',
              'I think about users and business together.',
              'I design with technology, not against it.',
              'I care about what happens after the design is handed off.',
            ].map((lesson, i) => (
              <Reveal as="li" key={lesson} delay={i * 60} className="border-b border-[var(--border)]">
                <div className="grid grid-cols-1 gap-2 py-8 md:grid-cols-12 md:items-baseline md:gap-8">
                  <span className="t-meta text-[var(--brand)] md:col-span-2">0{i + 1}</span>
                  <h3 className="t-sub text-[var(--ink)] md:col-span-10">{lesson}</h3>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* 05 — FROM PROBLEM TO PRODUCT */}
      <section className="bg-[var(--surface)] px-5 py-14 md:px-10 md:py-24" aria-labelledby="system-heading">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-5">
            <Reveal>
              <p className="s-label">From problem to product</p>
            </Reveal>
            <Reveal delay={60}>
              <h2 id="system-heading" className="t-sec mt-6 text-[var(--ink)]">
                I don’t just design screens.
              </h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="mt-6 max-w-md text-base leading-relaxed text-[var(--text-secondary)]">
                My role can begin with a vague business problem and end with a product experience the team can
                actually build.
              </p>
            </Reveal>
          </div>
          <div className="md:col-span-7">
            <Reveal delay={120}>
              <ol className="max-w-md">
                {['Problem', 'Research', 'Structure', 'Experience', 'System', 'Validation', 'Delivery'].map(
                  (step, i, arr) => (
                    <li key={step}>
                      <div className="t-meta border border-[var(--border-strong)] bg-[var(--bg)] px-4 py-3 text-[var(--ink)]">
                        {step}
                      </div>
                      {i < arr.length - 1 && (
                        <div className="py-1 pl-6 text-[var(--brand)]" aria-hidden>
                          ↓
                        </div>
                      )}
                    </li>
                  ),
                )}
              </ol>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 06 — WHAT I CAN BRING TO A TEAM */}
      <section className="px-5 py-14 md:px-10 md:py-24" aria-labelledby="bring-heading">
        <div className="mx-auto max-w-[1440px]">
          <Reveal>
            <p className="s-label">What I can bring to a team</p>
          </Reveal>
          <Reveal delay={60}>
            <h2 id="bring-heading" className="t-sec mt-6 max-w-2xl text-[var(--ink)]">
              One senior designer. Multiple perspectives.
            </h2>
          </Reveal>
          <ul className="mt-12 grid grid-cols-1 gap-px border border-[var(--border)] bg-[var(--border)] sm:grid-cols-2 lg:grid-cols-4">
            {[
              ['Product Strategy', '/services/product-design'],
              ['UX Strategy', '/services/ux-design-audit'],
              ['Product Design', '/services/product-design'],
              ['AI / ML Experience', '/services/ai-ml-experience'],
              ['SaaS Branding', '/services/saas-branding'],
              ['Design Systems', '/services/design-systems'],
              ['UX Audit', '/services/ux-design-audit'],
              ['Figma Design & Prototyping', '/services/figma-design-prototyping'],
            ].map(([label, to], i) => (
              <Reveal as="li" key={label + i} delay={i * 40} className="bg-[var(--bg)]">
                <Link
                  to={to}
                  className="group flex h-full flex-col justify-between gap-6 p-7 transition-colors duration-300 hover:bg-[var(--brand-tint)]"
                >
                  <h3 className="text-base font-extrabold tracking-[-0.01em] text-[var(--ink)] transition-colors group-hover:text-[var(--brand)]">
                    {label}
                  </h3>
                  <span className="t-meta text-[var(--brand)]" aria-hidden>
                    →
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* 07 — HOW I WORK */}
      <section className="bg-[var(--bg-dark)] px-5 py-14 text-[var(--on-dark)] md:px-10 md:py-24" aria-labelledby="how-heading">
        <div className="mx-auto max-w-[1440px]">
          <Reveal>
            <p className="s-label !text-[var(--brand-on-dark)]">How I work</p>
          </Reveal>
          <Reveal delay={60}>
            <h2 id="how-heading" className="t-sec mt-6 max-w-2xl">
              Senior thinking. Hands-on work.
            </h2>
          </Reveal>
          <ol className="mt-12 grid grid-cols-1 gap-px bg-[var(--on-dark-line)] sm:grid-cols-2 lg:grid-cols-3">
            {[
              ['Understand', 'Find the real problem.'],
              ['Challenge', 'Question assumptions.'],
              ['Structure', 'Make complexity easier to navigate.'],
              ['Design', 'Turn decisions into usable experiences.'],
              ['Validate', 'Test before calling it finished.'],
              ['Deliver', 'Work closely with product and engineering.'],
            ].map(([t, d], i) => (
              <Reveal as="li" key={t} delay={i * 50} className="bg-[var(--bg-dark)] p-7 md:p-8">
                <h3 className="text-lg font-extrabold tracking-[-0.01em] text-[var(--brand-on-dark)]">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--on-dark-dim)]">{d}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* 08 — SELECTED WORK */}
      <section className="px-5 py-14 md:px-10 md:py-24" aria-labelledby="about-work-heading">
        <div className="mx-auto max-w-[1440px]">
          <Reveal>
            <p className="s-label">Selected work</p>
          </Reveal>
          <Reveal delay={60}>
            <h2 id="about-work-heading" className="t-sec mt-6 max-w-2xl text-[var(--ink)]">
              Different problems. Different environments.
            </h2>
          </Reveal>
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            {projects.map((p, i) => (
              <Reveal key={p.slug} delay={i * 80}>
                <Link to={`/work/${p.slug}`} className="group block">
                  <div className="frame overflow-hidden">
                    <img
                      src={`/work/${p.shots[0]}.png`}
                      alt={`${p.name} — ${p.category}`}
                      className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                      loading="lazy"
                    />
                  </div>
                  <p className="t-meta mt-4 text-[var(--text-muted)]">{p.category}</p>
                  <h3 className="mt-1.5 text-lg font-extrabold tracking-[-0.01em] text-[var(--ink)] transition-colors group-hover:text-[var(--brand)]">
                    {p.name}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {p.tagline}. {p.result}.
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
          <Reveal delay={160}>
            <Link to="/work" className="u-link mt-10 inline-block text-sm font-bold text-[var(--brand)]">
              View Selected Work →
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 09 — WORK THAT CAN'T BE SHOWN */}
      <section className="border-t border-[var(--border)] px-5 py-14 md:px-10 md:py-24" aria-labelledby="private-heading">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-8 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-6">
            <Reveal>
              <h2 id="private-heading" className="t-sec max-w-xl text-[var(--ink)]">
                Not everything I’ve worked on can be published.
              </h2>
            </Reveal>
          </div>
          <div className="md:col-span-6">
            <Reveal delay={80}>
              <div className="max-w-xl space-y-5 text-base leading-relaxed text-[var(--text-secondary)]">
                <p>
                  Some projects were created inside organizations or under confidentiality restrictions. I won’t
                  publish work I don’t have permission to show.
                </p>
                <p>Relevant experience can be discussed privately when it is appropriate.</p>
              </div>
            </Reveal>
            <Reveal delay={140}>
              <Link to="/contact" className="u-link mt-8 inline-block text-sm font-bold text-[var(--brand)]">
                Discuss Relevant Experience →
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 10 — WHY WORK WITH ME */}
      <section className="bg-[var(--surface)] px-5 py-14 md:px-10 md:py-24" aria-labelledby="why-heading">
        <div className="mx-auto max-w-[1440px]">
          <Reveal>
            <h2 id="why-heading" className="t-sec max-w-2xl text-[var(--ink)]">
              Why bring in an experienced designer?
            </h2>
          </Reveal>
          <Reveal delay={60}>
            <p className="t-lede mt-6 max-w-2xl text-[var(--text-secondary)]">
              Complex problems don’t need more decoration. They need better questions, clearer decisions and
              disciplined execution.
            </p>
          </Reveal>
          <ul className="mt-12 grid grid-cols-1 gap-px border border-[var(--border)] bg-[var(--border)] sm:grid-cols-2 lg:grid-cols-3">
            {[
              '20+ years of experience',
              'Cross-domain perspective',
              'Strategy + execution',
              'Direct collaboration',
              'Product + UX thinking',
              'Hands-on design',
            ].map((f, i) => (
              <Reveal as="li" key={f} delay={i * 40} className="bg-[var(--surface)] p-7">
                <h3 className="flex items-baseline gap-3 text-base font-extrabold tracking-[-0.01em] text-[var(--ink)]">
                  <span className="text-[var(--brand)]" aria-hidden>
                    ✓
                  </span>
                  {f}
                </h3>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* 11 — CURRENT FOCUS */}
      <section className="px-5 py-14 md:px-10 md:py-24" aria-labelledby="focus-heading">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-8 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-5">
            <Reveal>
              <p className="s-label">Current focus</p>
            </Reveal>
            <Reveal delay={60}>
              <h2 id="focus-heading" className="t-sec mt-6 text-[var(--ink)]">
                What I’m focused on now.
              </h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="mt-6 max-w-md text-base leading-relaxed text-[var(--text-secondary)]">
                Technology is changing quickly. My focus is using that change to create products that are easier to
                understand, use and build.
              </p>
            </Reveal>
          </div>
          <div className="md:col-span-7">
            <Reveal delay={120}>
              <ul className="flex flex-wrap gap-3">
                {['Product Design', 'AI / ML Experiences', 'UX Strategy', 'Design Systems', 'Digital Products', 'SaaS'].map(
                  (f) => (
                    <li
                      key={f}
                      className="t-meta border border-[var(--border-strong)] px-4 py-2.5 text-[var(--ink)]"
                    >
                      {f}
                    </li>
                  ),
                )}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 12 — FINAL CONVERSION */}
      <section className="bg-[var(--bg-dark)] px-5 py-16 text-[var(--on-dark)] md:px-10 md:py-24" aria-labelledby="about-cta">
        <div className="mx-auto max-w-[1440px]">
          <Reveal>
            <h2 id="about-cta" className="t-hero-sm max-w-2xl">
              Have a difficult product problem?
            </h2>
          </Reveal>
          <Reveal delay={80}>
            <p className="t-lede mt-6 max-w-xl text-[var(--on-dark-dim)]">
              Tell me what you’re building, what’s not working and where you need help. We can start with the
              problem—not a predefined solution.
            </p>
          </Reveal>
          <Reveal delay={140}>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link to="/contact" className="btn">
                Start a Project →
              </Link>
              <Link
                to="/services/ux-design-audit"
                className="inline-flex items-center gap-2 rounded-xl border-[1.5px] border-[var(--on-dark-line)] px-6 py-3 text-[0.92rem] font-bold text-[var(--on-dark)] transition-colors hover:border-[var(--on-dark)] hover:bg-white/5 active:translate-y-px"
              >
                Request a Product Audit →
              </Link>
            </div>
          </Reveal>
          <Reveal delay={200}>
            <p className="t-meta mt-8 text-[var(--on-dark-dim)]">No perfect brief required.</p>
          </Reveal>
        </div>
      </section>
    </Layout>
  )
}
