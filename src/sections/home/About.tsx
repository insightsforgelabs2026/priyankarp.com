import { Link } from 'react-router'
import { Reveal } from '@/components/Reveal'

/**
 * WHY WORK DIRECTLY WITH PRIYANKAR — master brief §7.3.
 * Direct collaboration as the advantage, stated plainly.
 */
export default function About() {
  return (
    <section className="px-5 py-16 md:px-10 md:py-24" aria-labelledby="solo-heading">
      <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-10 md:grid-cols-12">
        <div className="md:col-span-5">
          <Reveal>
            <p className="t-meta text-[var(--brand)]">Why work directly with Priyankar</p>
          </Reveal>
          <Reveal delay={60}>
            <h2 id="solo-heading" className="t-sec mt-6 text-[var(--ink)]">
              Experienced design thinking, direct from the person doing the work.
            </h2>
          </Reveal>
        </div>
        <div className="md:col-span-7">
          <Reveal delay={80}>
            <p className="max-w-xl text-[17px] leading-relaxed text-[var(--ink)]">
              The person who understands your problem is the person designing the solution.
              No account managers between us, no handoffs to juniors, no decisions lost
              in translation. One senior designer is accountable for the result.
            </p>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-[var(--text-secondary)]">
              A background across design and front-end development means the designs arrive
              buildable: specs, states and the reasoning behind every decision, so your
              engineers implement rather than reinterpret.
            </p>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-7 text-[15px] leading-relaxed text-[var(--ink)]">
              <span className="font-semibold">Priyankar P</span>
              <span className="text-[var(--text-secondary)]">, Founder &amp; Product Designer</span>
            </p>
          </Reveal>
          <Reveal delay={240}>
            <Link to="/about" className="u-link mt-4 inline-block text-[15px] font-semibold text-[var(--brand)]">
              More about how I work
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
