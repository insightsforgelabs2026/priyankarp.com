import { useEffect } from 'react'
import { Link } from 'react-router'
import { initLenis } from '@/lib/scroll'
import Layout from '@/sections/Layout'
import PageHero from '@/sections/PageHero'
import { Fade, WordReveal } from '@/components/anim'

const beliefs = [
  {
    n: '01',
    t: 'Why the studio exists',
    d: 'Because good design work needs one mind holding the whole picture. Large agencies split strategy, brand, product and build across departments and re-assemble them at the end; the seams always show. A small studio keeps the thinking whole.',
  },
  {
    n: '02',
    t: 'What it believes',
    d: 'Clarity is a structure, not a style. Research before screens, definition before solutions, and accessibility and performance as design quality — not checklists bolted on at the end.',
  },
  {
    n: '03',
    t: 'What work it accepts',
    d: 'Brand, digital, product, AI and creative work for ambitious teams — startups to enterprise. The filter is the problem, not the budget: complex, consequential problems where design quality decides the outcome.',
  },
  {
    n: '04',
    t: 'How it collaborates',
    d: 'Directly. You work with the designer responsible for the work — no account layer, no handoffs, no junior bench. Progress is visible weekly, decisions arrive with their reasoning, and scope is honest.',
  },
  {
    n: '05',
    t: 'Why focused is valuable',
    d: 'A limited number of engagements at a time means every problem gets depth. The studio’s size is a choice, not a constraint — it is what makes senior attention on the whole engagement possible.',
  },
  {
    n: '06',
    t: 'When more hands are needed',
    d: 'Specialist capabilities — motion, 3D, additional engineering — are added when a project requires them, led by the same accountable design direction. The client gets one point of responsibility, not a vendor list.',
  },
]

/**
 * Studio — the company story. Founder-led, never a resume.
 * No employment history presented as client history.
 */
export default function StudioPage() {
  useEffect(() => {
    initLenis()
  }, [])

  return (
    <Layout>
      <PageHero
        eyebrow="Studio"
        title={
          <>
            A small studio for{' '}
            <span className="accent-text">ambitious teams and complex problems.</span>
          </>
        }
        lede="Independent by design. Multidisciplinary by practice. Senior by default."
      />

      {/* the studio story */}
      <section className="bg-white px-5 py-24 md:px-12 md:py-32" aria-label="The studio">
        <div className="mx-auto max-w-[1400px]">
          {beliefs.map((x) => (
            <Fade key={x.n}>
              <div className="ed-row grid grid-cols-1 gap-4 py-10 pl-5 md:grid-cols-12 md:gap-10 md:py-12">
                <span className="index-num text-2xl text-[var(--text-muted)] md:col-span-1">{x.n}</span>
                <h2 className="text-2xl font-extrabold !leading-[1.15] tracking-[-0.02em] text-[var(--ink)] md:col-span-4 md:text-3xl">
                  {x.t}
                </h2>
                <p className="max-w-2xl text-sm font-normal !leading-relaxed text-[var(--text-secondary)] md:col-span-7 md:text-[15.5px]">
                  {x.d}
                </p>
              </div>
            </Fade>
          ))}
        </div>
      </section>

      {/* the person behind the studio — a paragraph, not a resume */}
      <section className="bg-[var(--bg-secondary)] px-5 py-24 md:px-12 md:py-32" aria-labelledby="founder-heading">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 md:grid-cols-12">
          <Fade className="md:col-span-5">
            <p className="rail-label text-[var(--text-muted)]">The person behind the studio</p>
            <WordReveal
              as="h2"
              text="Twenty years of practice, one accountable hand."
              className="display-sec mt-8 !normal-case text-[var(--ink)]"
              stagger={0.05}
            />
          </Fade>
          <Fade delay={0.1} className="md:col-span-7">
            <div className="max-w-2xl space-y-5 text-base font-normal !leading-relaxed text-[var(--text-secondary)] md:text-lg">
              <p>
                Priyankar founded the studio after two decades designing and
                building for the web — brand, product and front-end in one
                continuous practice. That range is the studio’s operating
                advantage: the person defining the strategy is the person
                designing the interface, and the person designing the interface
                understands exactly what it takes to build it.
              </p>
              <p>
                What you get is not a portfolio of past employers — it is a
                working method: understand the problem, design the system, ship
                the work, and stand behind it.
              </p>
            </div>
            <Link to="/contact" className="btn-pill mt-10">
              Start a Project <span aria-hidden>→</span>
            </Link>
          </Fade>
        </div>
      </section>
    </Layout>
  )
}
