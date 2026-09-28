import { Link } from 'react-router'
import { Reveal } from '@/components/Reveal'
import { services } from '@/data/services'

/** 04 — EXPERTISE. What the studio is genuinely expert in — from real service data. */
export default function Expertise() {
  const expertise = services.map((s) => ({
    n: s.n,
    title: s.title,
    body: s.tagline,
    items: s.deliverables.slice(0, 5),
    to: `/services/${s.slug}`,
  }))
  return (
    <section className="bg-[var(--surface)] px-5 py-16 md:px-10 md:py-24" aria-labelledby="exp-heading">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <p className="s-label"><span className="n">04</span> Expertise</p>
        </Reveal>
        <Reveal delay={60}>
          <h2 id="exp-heading" className="t-sec mt-8 max-w-2xl text-[var(--ink)]">
            The capabilities behind every engagement
          </h2>
        </Reveal>
        <div className="mt-12 grid grid-cols-1 gap-px border border-[var(--border)] bg-[var(--border)] md:grid-cols-2 lg:grid-cols-3">
          {expertise.map((e, i) => (
            <Reveal key={e.n} delay={i * 50} className={`bg-[var(--surface)] p-8 md:p-9 ${i === 0 ? 'lg:col-span-2' : ''}`}>
              <p className="t-meta text-[var(--brand)]">{e.n}</p>
              <h3 className="mt-3 text-lg font-extrabold tracking-[-0.01em] text-[var(--ink)]">{e.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-[var(--text-secondary)]">{e.body}</p>
              <h4 className="t-meta mt-5 text-[var(--text-muted)]">Deliverables</h4>
              <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1.5 text-[13px] font-semibold text-[var(--text-muted)]">
                {e.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
        <Reveal delay={120}>
          <Link to="/services" className="u-link mt-10 inline-block text-sm font-bold text-[var(--brand)]">
            All services →
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
