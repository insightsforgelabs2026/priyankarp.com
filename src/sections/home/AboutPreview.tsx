import { Link } from 'react-router'
import { Reveal } from '@/components/Reveal'

/**
 * 06 — ABOUT PREVIEW. Short and factual: the experience facts from the About
 * page, no portrait, no repeated name, one link through to the full story.
 */
export default function AboutPreview() {
  return (
    <section className="border-t border-[var(--border)] px-5 py-16 md:px-10 md:py-28" aria-labelledby="about-preview-heading">
      <div className="mx-auto max-w-[1360px]">
        <Reveal>
          <h2 id="about-preview-heading" className="t-sec max-w-2xl text-[var(--ink)]">
            The person you work with.
          </h2>
        </Reveal>
        <Reveal delay={80}>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-[var(--text-secondary)]">
            I bring 18+ years across graphic design, web design and frontend development, with 10+ years in UX and product design. That path means I design beyond how an interface looks: how people use it, and what it costs your team to build. You work directly with me, from first conversation to final deliverable.
          </p>
        </Reveal>
        <Reveal delay={140}>
          <p className="mt-8">
            <Link to="/about" className="u-link text-sm font-semibold text-[var(--brand-text)]">
              More about how I work
            </Link>
          </p>
        </Reveal>
      </div>
    </section>
  )
}
