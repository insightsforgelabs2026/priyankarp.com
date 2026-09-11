import { Link } from 'react-router'
import { Fade } from '@/components/anim'

/** Slim closing CTA shown at the bottom of major pages, per the launch brief. */
export default function BottomCta() {
  return (
    <section className="border-t border-[var(--border)] bg-white px-5 py-10 md:px-12 md:py-12" aria-label="Start a project">
      <Fade className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-6">
        <p className="max-w-xl text-lg font-bold !leading-snug tracking-[-0.01em] text-[var(--ink)] md:text-xl">
          Building a complex product? Let’s talk about it.
        </p>
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 border-2 border-[var(--brand)] px-6 py-3 text-sm font-bold uppercase tracking-[0.08em] text-[var(--brand)] transition-colors hover:bg-[var(--brand)] hover:text-white"
        >
          Start a Project →
        </Link>
      </Fade>
    </section>
  )
}
