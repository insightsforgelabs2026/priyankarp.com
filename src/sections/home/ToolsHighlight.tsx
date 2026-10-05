import { Link } from 'react-router'
import { Reveal } from '@/components/Reveal'

/** TOOLS HIGHLIGHT — the free calculator, surfaced on the homepage. */
export default function ToolsHighlight() {
  return (
    <section className="px-5 py-20 md:px-10 md:py-32" aria-labelledby="tools-highlight-heading">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <p className="s-label">Free tool</p>
        </Reveal>
        <div className="mt-8 grid grid-cols-1 gap-10 border border-[var(--border)] bg-[var(--surface)] p-8 md:grid-cols-12 md:p-12">
          <div className="md:col-span-7">
            <Reveal delay={60}>
              <h2 id="tools-highlight-heading" className="t-sec text-[var(--ink)]">
                What is workflow friction costing you?
              </h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-[var(--text-secondary)]">
                Users who drop out of a key workflow don’t complain — they don’t convert, renew or expand. Three
                numbers estimate the size of that leak, per month.
              </p>
            </Reveal>
          </div>
          <div className="flex flex-col justify-end md:col-span-5">
            <Reveal delay={160}>
              <Link to="/tools" className="btn w-full justify-center md:w-auto">
                Try the Calculator →
              </Link>
            </Reveal>
            <Reveal delay={200}>
              <p className="t-meta mt-5 text-[var(--text-muted)]">
                Workflow Friction Calculator — free, no sign-up
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
