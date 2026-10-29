import { Reveal } from '@/components/Reveal'

/**
 * WHY ONE PERSON IS THE ADVANTAGE. Solo framing, stated plainly —
 * the thing agencies can't offer is the mechanism of quality here.
 */
export default function About() {
  return (
    <section className="px-5 py-20 md:px-10 md:py-28" aria-labelledby="solo-heading">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 md:grid-cols-12">
        <div className="md:col-span-5">
          <Reveal>
            <p className="t-meta text-[var(--brand)]">One person, on purpose</p>
          </Reveal>
          <Reveal delay={60}>
            <h2 id="solo-heading" className="t-sec mt-6 text-[var(--ink)]">
              Why a solo senior designer.
            </h2>
          </Reveal>
        </div>
        <div className="md:col-span-7">
          <Reveal delay={80}>
            <p className="max-w-xl text-[17px] leading-relaxed text-[var(--ink)]">
              You talk to the person who does the work, because there’s only one person. Nothing
              gets lost between a sales call, an account manager, and a junior designer you’ve
              never met.
            </p>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-[var(--text-secondary)]">
              I’ve spent [20+ — CONFIRM] years across design and front-end development, so the
              designs arrive buildable — not as pictures your engineers have to reinterpret.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
