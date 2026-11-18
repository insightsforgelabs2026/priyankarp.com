import { Link } from 'react-router'
import Layout from '@/sections/Layout'
import { Reveal } from '@/components/Reveal'
import SectionTag from '@/components/SectionTag'

const capabilities = [
  {
    title: 'Product discovery and research',
    desc: 'Stakeholder interviews, user research, analytics review and competitive analysis, synthesised into decisions rather than decks. Every engagement starts from evidence.',
  },
  {
    title: 'UX architecture',
    desc: 'Information architecture, user flows and interaction models for complex, multi-role products. The structure is resolved before a single screen is designed.',
  },
  {
    title: 'Interface design',
    desc: 'High-fidelity UI for SaaS, enterprise platforms and AI-powered experiences. Dense, data-heavy screens designed to stay readable under real working conditions.',
  },
  {
    title: 'AI experience design',
    desc: 'Interaction patterns for AI features: output presentation, trust and feedback loops, human review and control, error and uncertainty states.',
  },
  {
    title: 'Design systems',
    desc: 'Tokens, component libraries and documentation that keep design consistent across teams and make every future feature faster to ship.',
  },
  {
    title: 'Frontend development',
    desc: 'Responsive, accessible implementation of the designs I create. Design and build by the same hands means what gets designed is what ships.',
  },
]

const proof = [
  'Every engagement led personally by a senior designer with 20 years across design and technology.',
  'Written scope with deliverables, timeline and commercials agreed before anything starts.',
  'Design arrives buildable: specs, states and the reasoning behind each decision.',
  'Clients in India and internationally, working remote-first across time zones.',
]

/** Capabilities — what the practice can do, as evidence, not adjectives. */
export default function CapabilitiesPage() {
  return (
    <Layout>
      <section className="px-5 md:px-10" aria-labelledby="cap-hero">
        <div className="mx-auto max-w-[1360px] pb-14 pt-16 md:pb-20 md:pt-24">
          <Reveal>
            <SectionTag label="Capabilities" className="max-w-md" />
          </Reveal>
          <Reveal delay={60}>
            <h1 id="cap-hero" className="t-page mt-8 max-w-3xl text-[var(--ink)]">
              Research, structure, interface, systems and build. One person for all of it.
            </h1>
          </Reveal>
          <Reveal delay={120}>
            <p className="t-lede mt-6 max-w-2xl text-[var(--text-secondary)]">
              Six capabilities, one senior designer accountable for all of them. No handoffs
              between strategy, design and build, so nothing gets lost in translation.
            </p>
          </Reveal>
          <Reveal delay={180}>
            <div className="mt-9">
              <Link to="/contact" className="btn">
                Send Enquiry
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="px-5 py-14 md:px-10 md:py-20" aria-label="Capabilities list">
        <div className="mx-auto max-w-[1360px]">
          <ol className="border-t border-[var(--border)]">
            {capabilities.map((c, i) => (
              <Reveal as="li" key={c.title} delay={i * 40} className="border-b border-[var(--border)]">
                <div className="grid grid-cols-1 gap-3 py-9 md:grid-cols-12 md:gap-8">
                  <h2 className="text-lg font-semibold tracking-[-0.01em] text-[var(--ink)] md:col-span-4">
                    {c.title}
                  </h2>
                  <p className="max-w-2xl text-[15px] leading-relaxed text-[var(--text-secondary)] md:col-span-8">
                    {c.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-[var(--bg-dark)] px-5 py-14 text-[var(--on-dark)] md:px-10 md:py-20" aria-labelledby="cap-how">
        <div className="mx-auto max-w-[1360px]">
          <Reveal>
            <SectionTag onDark label="Working together" className="max-w-md" />
            <h2 id="cap-how" className="t-sec mt-6 max-w-2xl text-[#e6f4ee]">
              How that translates into working with me.
            </h2>
          </Reveal>
          <ul className="mt-12 grid grid-cols-1 gap-x-10 gap-y-8 md:grid-cols-2">
            {proof.map((p, i) => (
              <Reveal as="li" key={p} delay={i * 60}>
                <p className="border-t border-[var(--on-dark-line)] pt-5 text-[15px] leading-relaxed text-[var(--on-dark-dim)]">
                  {p}
                </p>
              </Reveal>
            ))}
          </ul>
          <Reveal delay={200}>
            <div className="mt-12">
              <Link to="/services" className="u-link text-sm font-semibold text-[var(--brand-on-dark)]">
                See how capabilities map to services
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </Layout>
  )
}
