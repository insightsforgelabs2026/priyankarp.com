import { Link } from 'react-router'
import Layout from '@/sections/Layout'
import { Reveal } from '@/components/Reveal'
import { projects } from '@/data/projects'
import { industries } from '@/data/industries'

/**
 * About — first-person, principal-led. Covers the six things senior
 * decision-makers need before they enquire: who I am, why complex SaaS/AI,
 * how I approach problems, why direct access matters, how I work with
 * engineering, and what working together looks like.
 */
export default function AboutPage() {
  return (
    <Layout>
      {/* 01 — HERO. Typography-led editorial banner: no graphic, no
          decorative right column — the copy is the visual. */}
      <section className="relative overflow-hidden bg-[var(--bg-dark)] px-5 text-[var(--on-dark)] md:px-10" aria-labelledby="about-hero">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-12 pb-20 pt-24 md:grid-cols-12 md:gap-16 md:pb-32 md:pt-36">
          <div className="md:col-span-8">
            <Reveal>
              <p className="t-meta text-[var(--brand-on-dark)]">About</p>
            </Reveal>
            <Reveal delay={60}>
              <h1 id="about-hero" className="t-page mt-7 max-w-[16ch]">
                Experienced design thinking, without the layers.
              </h1>
            </Reveal>
            <Reveal delay={120}>
              <p className="t-lede mt-8 max-w-[56ch] text-[var(--on-dark-dim)]">
                Direct collaboration, considered decisions and design focused on the needs of your
                business and its users.
              </p>
              <p className="mt-5 max-w-[56ch] text-[15px] leading-relaxed text-[var(--on-dark-dim)]">
                I’m Priyankar — I work alone, and I do the work myself:
                product design and UX for complex SaaS, enterprise and AI products, with a background
                across design, digital and front-end development.
              </p>
            </Reveal>
            <Reveal delay={180}>
              <p className="t-meta mt-10 border-t border-[var(--on-dark-line)] pt-6 text-[var(--on-dark-dim)]">
                <span className="text-[var(--on-dark)]">Priyankar P</span> — Senior Product Designer · UX Strategist · Founder
              </p>
            </Reveal>
          </div>
          <div className="md:col-span-4">
            <Reveal delay={140}>
              <figure className="max-w-[300px]">
                <img
                  src="/priyankar-portrait.jpg"
                  alt="Priyankar P — founder and product designer"
                  width="640"
                  height="963"
                  loading="eager"
                  className="w-full rounded-[var(--r-md)] grayscale transition-[filter] duration-500 hover:grayscale-0"
                />
                <figcaption className="t-meta mt-4 text-[var(--on-dark-dim)]">
                  Priyankar Potladurthi
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 02 — WHY COMPLEX SAAS, ENTERPRISE AND AI */}
      <section className="px-5 py-14 md:px-10 md:py-20" aria-labelledby="why-complex-heading">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-10 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-5">
            <Reveal>
              <p className="s-label">Why complex products</p>
            </Reveal>
            <Reveal delay={60}>
              <h2 id="why-complex-heading" className="t-sec mt-6 text-[var(--ink)]">
                I work where the interface is the hard part.
              </h2>
            </Reveal>
          </div>
          <div className="md:col-span-7">
            <Reveal delay={100}>
              <div className="max-w-2xl space-y-5 text-base leading-relaxed text-[var(--text-secondary)]">
                <p>
                  Simple products forgive mediocre design. Complex ones don’t. Enterprise workflows, multi-role
                  permissions, data-dense screens, AI features that need to earn trust — these are the products
                  where design decisions carry real cost, and where I do my best work.
                </p>
                <p>
                  I’ve worked through several generations of digital products. The tools, platforms and technology
                  all changed. The fundamentals didn’t.
                </p>
              </div>
            </Reveal>
            <Reveal delay={160}>
              <ul className="mt-8 max-w-2xl space-y-3">
                {['Understand the problem.', 'Understand the people.', 'Simplify the complexity.', 'Design what matters.'].map(
                  (line) => (
                    <li
                      key={line}
                      className="flex items-baseline gap-3 border-b border-[var(--border)] pb-3 text-xl font-semibold tracking-[-0.01em] text-[var(--ink)]"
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
              <p className="t-meta mt-10 text-[var(--text-muted)]">SaaS · Enterprise · AI / ML · Web · Mobile</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 03 — HOW I APPROACH PROBLEMS */}
      <section className="bg-[var(--bg-dark)] px-5 py-14 text-[var(--on-dark)] md:px-10 md:py-20" aria-labelledby="approach-heading">
        <div className="mx-auto max-w-[1360px]">
          <Reveal>
            <p className="s-label !text-[var(--brand-on-dark)]">How I approach problems</p>
          </Reveal>
          <Reveal delay={60}>
            <h2 id="approach-heading" className="t-sec mt-6 max-w-2xl">
              Experience changes how you solve problems.
            </h2>
          </Reveal>
          <ol className="mt-12 border-t border-[var(--on-dark-line)]">
            {[
              ['I question the problem before designing the solution.', 'Most redesign requests are symptoms. The first job is finding what’s actually broken — in the workflow, not just on the screen.'],
              ['I simplify before adding features.', 'Complexity is usually a structure problem. Fewer, clearer steps beat more options.'],
              ['I think about users and business together.', 'A design that ignores activation, retention or sales cycles isn’t finished, however good it looks.'],
              ['I design with technology, not against it.', 'I’ve built front-ends myself. Decisions account for what engineering can realistically ship and maintain.'],
              ['I care about what happens after handoff.', 'Specs, systems and states that survive contact with a real backlog — not a Figma file that dies in the handoff meeting.'],
            ].map(([lesson, detail], i) => (
              <Reveal as="li" key={lesson} delay={i * 60} className="border-b border-[var(--on-dark-line)]">
                <div className="grid grid-cols-1 gap-2 py-8 md:grid-cols-12 md:items-baseline md:gap-8">
                  <h3 className="t-sub md:col-span-6">{lesson}</h3>
                  <p className="text-base leading-relaxed text-[var(--on-dark-dim)] md:col-span-6">{detail}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* 04 — WHY DIRECT ACCESS MATTERS */}
      <section className="px-5 py-14 md:px-10 md:py-20" aria-labelledby="direct-heading">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-10 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-5">
            <Reveal>
              <p className="s-label">Principal-led</p>
            </Reveal>
            <Reveal delay={60}>
              <h2 id="direct-heading" className="t-sec mt-6 text-[var(--ink)]">
                No account managers. No handoffs between people who decide and people who do.
              </h2>
            </Reveal>
          </div>
          <div className="md:col-span-7">
            <Reveal delay={100}>
              <div className="max-w-2xl space-y-5 text-base leading-relaxed text-[var(--text-secondary)]">
                <p>
                  In an agency, the senior person wins the work and someone else delivers it. Here, the person on
                  your first call is the person reviewing your workflows, making the design decisions and sitting
                  in the walkthrough at the end.
                </p>
                <p>
                  That matters for complex products. Context doesn’t get lost between a strategist, a designer and
                  a project manager. Decisions are faster, and when something needs judgment instead of process,
                  you’re talking to the person with twenty years of it.
                </p>
                <p>
                  The trade-off is deliberate: I take on fewer engagements so each one gets senior attention. If a
                  project needs a large team rather than a senior lead, I’ll say so on the first call.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 05 — WORKING WITH ENGINEERING */}
      <section className="bg-[var(--surface)] px-5 py-14 md:px-10 md:py-20" aria-labelledby="engineering-heading">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-10 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-5">
            <Reveal>
              <p className="s-label">Working with engineering</p>
            </Reveal>
            <Reveal delay={60}>
              <h2 id="engineering-heading" className="t-sec mt-6 text-[var(--ink)]">
                Designed to be built, not just approved.
              </h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="mt-6 max-w-md text-base text-[var(--text-secondary)]">
                I come from a background that includes front-end development. That shows up in how the work is
                delivered.
              </p>
            </Reveal>
          </div>
          <div className="md:col-span-7">
            <Reveal delay={120}>
              <ul className="max-w-2xl border-t border-[var(--border)]">
                {[
                  ['Developer-ready files', 'Structured Figma with named components, tokens and states — not flattened mockups.'],
                  ['Systems, not screens', 'Design systems your team can extend after the engagement ends.'],
                  ['Realistic scope', 'Interactions and layouts that fit your stack — React, Tailwind and modern component libraries included.'],
                  ['Availability during build', 'Questions get answered by the person who made the decision, while it’s being built.'],
                ].map(([t, d]) => (
                  <li key={t} className="border-b border-[var(--border)] py-5">
                    <h3 className="text-base font-semibold tracking-[-0.01em] text-[var(--ink)]">{t}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">{d}</p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 06 — EXPERIENCE ACROSS DOMAINS */}
      <section className="px-5 py-14 md:px-10 md:py-20" aria-labelledby="domains-heading">
        <div className="mx-auto max-w-[1360px]">
          <Reveal>
            <p className="s-label">Experience across domains</p>
          </Reveal>
          <Reveal delay={60}>
            <h2 id="domains-heading" className="t-sec mt-6 max-w-3xl text-[var(--ink)]">
              Industrial software, healthcare, e-commerce, AI — the brief is always the same: dense products people can actually use.
            </h2>
          </Reveal>
          <div className="mt-12 grid grid-cols-2 gap-px border border-[var(--border)] bg-[var(--border)] sm:grid-cols-3 lg:grid-cols-4">
            {industries.map((ind, i) => (
              <Reveal key={ind.name} delay={i * 40} className="bg-[var(--bg)] p-7 md:p-9">
                <h3 className="break-words text-lg font-semibold tracking-[-0.01em] text-[var(--ink)] md:text-xl">{ind.name}</h3>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 07 — SELECTED WORK */}
      <section className="bg-[var(--bg-dark)] px-5 py-14 text-[var(--on-dark)] md:px-10 md:py-20" aria-labelledby="about-work-heading">
        <div className="mx-auto max-w-[1360px]">
          <Reveal>
            <p className="s-label !text-[var(--brand-on-dark)]">Selected work</p>
          </Reveal>
          <Reveal delay={60}>
            <h2 id="about-work-heading" className="t-sec mt-6 max-w-2xl">
              Different problems. Different environments.
            </h2>
          </Reveal>
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            {projects.map((p, i) => (
              <Reveal key={p.slug} delay={i * 80}>
                <Link to={`/work/${p.slug}`} className="group block">
                  <div className="frame overflow-hidden">
                    <img
                      src={`/work/${p.shots[0]}.webp`}
                      alt={`${p.name} — ${p.category}`}
                      className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                      loading="lazy"
                    />
                  </div>
                  <p className="t-meta mt-4 text-[var(--on-dark-dim)]">{p.category}</p>
                  <h3 className="mt-1.5 text-lg font-semibold tracking-[-0.01em] transition-colors group-hover:text-[var(--brand-on-dark)]">
                    {p.name}
                  </h3>
                  <p className="mt-1 text-sm text-[var(--on-dark-dim)]">
                    {p.tagline}. {p.result}.
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 08 — WORK THAT CAN'T BE SHOWN */}
      <section className="border-t border-[var(--border)] px-5 py-14 md:px-10 md:py-20" aria-labelledby="private-heading">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-8 md:grid-cols-12 md:gap-16">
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
                <p>Relevant experience can be discussed privately when appropriate.</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 09 — WHAT TO EXPECT */}
      <section className="bg-[var(--surface)] px-5 py-14 md:px-10 md:py-20" aria-labelledby="expect-heading">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-10 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-5">
            <Reveal>
              <p className="s-label">Working together</p>
            </Reveal>
            <Reveal delay={60}>
              <h2 id="expect-heading" className="t-sec mt-6 text-[var(--ink)]">
                What you can expect when we work together.
              </h2>
            </Reveal>
          </div>
          <div className="md:col-span-7">
            <Reveal delay={100}>
              <ul className="max-w-2xl border-t border-[var(--border)]">
                {[
                  ['A direct answer on fit', 'If your problem isn’t one I’m the right person for, you’ll hear that early — with a pointer in a better direction where I can.'],
                  ['A written scope before anything starts', 'Deliverables, timeline and commercials agreed up front. No surprise invoices, no public rate card — proposals are tailored to your product and scope.'],
                  ['Senior attention throughout', 'I take on a small number of engagements at a time, and I don’t hand your project down.'],
                  ['Decisions you can defend', 'Every recommendation comes with the reasoning, so you can argue for it internally without me in the room.'],
                  ['Work your team can ship', 'Systems, specs and files built for the engineers who inherit them.'],
                ].map(([t, d]) => (
                  <li key={t} className="border-b border-[var(--border)] py-5">
                    <h3 className="text-base font-semibold tracking-[-0.01em] text-[var(--ink)]">{t}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">{d}</p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 10 — CLOSING CTA */}
      <section className="px-5 py-14 md:px-10 md:py-20" aria-labelledby="about-cta-heading">
        <div className="mx-auto max-w-[1360px]">
          <Reveal>
            <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <h2 id="about-cta-heading" className="t-sec text-[var(--ink)]">
                  If this sounds right, the next step is a short call.
                </h2>
                <p className="t-lede mt-6 text-[var(--text-secondary)]">
                  Tell me about your product and what’s not working. If it’s a fit, you get a written scope with
                  deliverables, timeline and price before anything starts.
                </p>
              </div>
              <Link to="/contact" className="btn shrink-0">
                Start a project →
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </Layout>
  )
}
