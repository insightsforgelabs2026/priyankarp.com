import { Reveal } from '@/components/Reveal'

/**
 * 08 — TESTIMONIALS.
 * PLACEHOLDER — no quotes are shown until genuine client testimonials
 * are provided. The section structure is ready; it renders nothing
 * invented. Replace `quotes` with real attributed testimonials.
 */
const quotes: { quote: string; name: string; role: string }[] = []

export default function Testimonials() {
  if (quotes.length === 0) return null
  return (
    <section className="px-5 py-16 md:px-10 md:py-24" aria-labelledby="tst-heading">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <p className="s-label"><span className="n">08</span> Testimonials</p>
        </Reveal>
        <Reveal delay={60}>
          <h2 id="tst-heading" className="t-sec mt-8 max-w-xl text-[var(--ink)]">
            What clients say
          </h2>
        </Reveal>
        <div className="mt-12 grid grid-cols-1 gap-px border border-[var(--border)] bg-[var(--border)] md:grid-cols-2">
          {quotes.map((q, i) => (
            <Reveal key={q.name} delay={i * 60} className="bg-[var(--bg)] p-8 md:p-10">
              <blockquote className="text-lg font-semibold leading-relaxed text-[var(--ink)]">“{q.quote}”</blockquote>
              <footer className="mt-5">
                <p className="text-sm font-bold text-[var(--ink)]">{q.name}</p>
                <p className="text-[13px] text-[var(--text-muted)]">{q.role}</p>
              </footer>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
