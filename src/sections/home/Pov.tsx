import { Fade, WordReveal } from '@/components/anim'

/** Positioning statement — the editorial anchor after the hero. */
export default function Pov() {
  return (
    <section
      className="bg-[var(--brand)] px-5 py-24 text-white md:px-12 md:py-36"
      aria-labelledby="pov-heading"
    >
      <div className="mx-auto max-w-[1400px]">
        <Fade>
          <p className="rail-label text-white/80" style={{ ['--brand' as string]: '#ffffff' }}>The problem</p>
        </Fade>
        <WordReveal
          as="h2"
          text="Complex ideas shouldn't create complicated experiences."
          className="display-sec mt-8 max-w-5xl !normal-case text-white md:mt-12"
          stagger={0.05}
        />
        <Fade className="mt-10">
          <ul className="flex flex-wrap gap-x-3 gap-y-2 text-sm font-bold uppercase tracking-[0.12em] text-white/85" aria-label="Disciplines">
            {['Brand', 'Digital', 'Product', 'AI', 'Creative', 'Technology'].map((d, i, arr) => (
              <li key={d} className="flex items-center gap-3">
                <span>{d}</span>
                {i < arr.length - 1 && <span aria-hidden className="text-white/60">·</span>}
              </li>
            ))}
          </ul>
        </Fade>
        <Fade className="mt-8 max-w-xl">
          <p className="text-base font-normal !leading-relaxed text-white/85 md:text-lg">
            Products become difficult when information, interaction, technology
            and communication don't work together. We bring those pieces into
            one clear experience.
          </p>
        </Fade>
      </div>
    </section>
  )
}
