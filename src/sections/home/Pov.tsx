import { Fade, WordReveal } from '@/components/anim'

/** Positioning statement — the editorial anchor after the hero. */
export default function Pov() {
  return (
    <section
      className="bg-[var(--bg-inverse)] px-5 py-24 text-[var(--on-dark)] md:px-12 md:py-36"
      aria-labelledby="pov-heading"
    >
      <div className="mx-auto max-w-[1400px]">
        <Fade>
          <p className="rail-label rail-label-on-dark text-[var(--on-dark-faint)]">Positioning</p>
        </Fade>
        <WordReveal
          as="h2"
          text="From identity to interface. From product thinking to final implementation."
          className="display-sec mt-8 max-w-5xl !normal-case text-[var(--on-dark)] md:mt-12"
          stagger={0.05}
        />
        <Fade className="mt-10">
          <ul className="flex flex-wrap gap-x-3 gap-y-2 text-sm font-bold uppercase tracking-[0.12em] text-[var(--on-dark-dim)]" aria-label="Disciplines">
            {['Brand', 'Digital', 'Product', 'AI', 'Creative', 'Frontend'].map((d, i, arr) => (
              <li key={d} className="flex items-center gap-3">
                <span>{d}</span>
                {i < arr.length - 1 && <span aria-hidden className="text-[var(--lime)]">·</span>}
              </li>
            ))}
          </ul>
        </Fade>
        <Fade className="mt-8 max-w-xl">
          <p className="text-base font-normal !leading-relaxed text-[var(--on-dark-dim)] md:text-lg">
            One studio across the whole experience — so the brand, the product
            and the website are designed as one thing, not handed off between
            three vendors and re-assembled at the end.
          </p>
        </Fade>
      </div>
    </section>
  )
}
