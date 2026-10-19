import Layout from '@/sections/Layout'
import MeshBackground from '@/components/MeshBackground'
import { Reveal } from '@/components/Reveal'
import { BookCall } from '@/components/BookCall'

/**
 * About — the founder, plainly: photo, short bio, who does the work,
 * relevant experience, location, and a direct next step.
 */
export default function AboutPage() {
  return (
    <Layout>
      {/* HERO */}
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
              Hi, I’m Priyankar.
            </h1>
          </Reveal>
          <Reveal delay={120}>
            <p className="t-lede mt-6 max-w-2xl text-[var(--on-dark-dim)]">
              A product designer who has worked across UX, product design, visual design and front-end
              development. I turn complex B2B SaaS workflows into experiences users can finish.
            </p>
          </Reveal>
        </div>
      </section>

      {/* PHOTO + BIO */}
      <section className="px-5 py-14 md:px-10 md:py-24" aria-labelledby="bio-heading">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-5">
            <Reveal>
              {/* [[REPLACE: headshot]] — founder photo goes here when supplied */}
              <div className="frame flex aspect-[4/5] max-w-sm items-center justify-center bg-[var(--surface)] p-8">
                <p className="t-meta text-center text-[var(--text-muted)]">[[REPLACE: headshot]]</p>
              </div>
              <p className="t-meta mt-4 text-[var(--text-muted)]">
                Hi, I’m Priyankar. I lead every project personally.
              </p>
            </Reveal>
          </div>
          <div className="md:col-span-7">
            <Reveal>
              <h2 id="bio-heading" className="s-label">The short version</h2>
            </Reveal>
            <Reveal delay={80}>
              <div className="mt-6 max-w-2xl space-y-5 text-base leading-relaxed text-[var(--text-secondary)]">
                <p>
                  I’ve spent my career inside digital products — designing them, structuring them and building
                  the frontends that ship them.
                </p>
                <p>
                  I work independently, which means the person you talk to is the person who does the work and
                  stands behind it.
                </p>
                <p>
                  My focus is B2B SaaS: products where the workflows have grown complicated and the interface
                  hasn’t kept up.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* WHO DOES THE WORK */}
      <section className="bg-[var(--surface)] px-5 py-14 md:px-10 md:py-24" aria-labelledby="who-heading">
        <div className="mx-auto max-w-[1440px]">
          <Reveal>
            <h2 id="who-heading" className="t-sec max-w-2xl text-[var(--ink)]">
              Who does the work: me.
            </h2>
          </Reveal>
          <Reveal delay={80}>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">
              No juniors, no account managers, no handoffs. Every engagement is founder-led from the first call
              to the final deliverable — that’s the point of working with an independent designer.
            </p>
          </Reveal>
        </div>
      </section>

      {/* RELEVANT EXPERIENCE */}
      <section className="px-5 py-14 md:px-10 md:py-24" aria-labelledby="exp-heading">
        <div className="mx-auto max-w-[1440px]">
          <Reveal>
            <h2 id="exp-heading" className="s-label">Relevant experience</h2>
          </Reveal>
          <Reveal delay={80}>
            <div className="mt-8 max-w-2xl">
              <p className="t-meta border border-dashed border-[var(--border-strong)] px-4 py-3 text-[var(--text-muted)]">
                [[REPLACE: relevant experience — roles, companies, domains]]
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* LOCATION */}
      <section className="border-t border-[var(--border)] px-5 py-14 md:px-10 md:py-20" aria-label="Location">
        <Reveal className="mx-auto max-w-[1440px]">
          <p className="text-base text-[var(--text-secondary)]">
            <span className="font-semibold text-[var(--ink)]">Location.</span>{' '}
            Based in India, working with teams in the US and UAE.
          </p>
        </Reveal>
      </section>

      {/* CTA */}
      <section className="bg-[var(--bg-dark)] px-5 py-14 text-[var(--on-dark)] md:px-10 md:py-20" aria-labelledby="about-cta">
        <Reveal className="mx-auto flex max-w-[1440px] flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2 id="about-cta" className="t-sec">Tell me about your project.</h2>
            <p className="mt-4 text-[15px] text-[var(--on-dark-dim)]">I reply within 24 hours.</p>
          </div>
          <BookCall source="about" className="btn shrink-0" />
        </Reveal>
      </section>
    </Layout>
  )
}
