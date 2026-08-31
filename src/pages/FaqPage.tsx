import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { initLenis } from '@/lib/scroll'
import Layout from '@/sections/Layout'
import { Fade } from '@/components/anim'
import { DISPLAY_EMAIL, mailto } from '@/lib/site'

interface QA {
  q: string
  a: string
}

const groups: { name: string; items: QA[] }[] = [
  {
    name: 'About the studio',
    items: [
      {
        q: 'Is Priyankar P an agency or a freelancer?',
        a: 'Neither, in the usual sense. It’s an independent design studio — you work directly with one senior designer, founder-led, across the whole engagement. There’s no account layer and no junior bench, but also no single-skill ceiling: strategy, UX, UI and front-end all sit in the same place.',
      },
      {
        q: 'Who will actually work on my project?',
        a: 'Priyankar, personally, from first conversation to final deliverable. That’s the point of the studio model — the person you talk to is the person who does the work and stands behind it.',
      },
      {
        q: 'Where are you based, and do you work remotely?',
        a: 'The studio works remotely with clients and collaborates across time zones. Working sessions are scheduled to overlap with your team’s day — the specifics get agreed when we scope the engagement.',
      },
    ],
  },
  {
    name: 'Services & scope',
    items: [
      {
        q: 'What services does the studio offer?',
        a: 'Five: Website Design, UX Design, Product Design, Design Systems and Design Engineering. Most engagements blend several — a website project, for example, usually spans strategy, UX, UI and build. The Services page breaks each one down.',
      },
      {
        q: 'Do you only design, or do you also build?',
        a: 'Both, where it helps. Design engineering — high-fidelity prototyping and front-end implementation — is a core part of the practice. For products with an existing engineering team, the deliverable is design that team can build from directly.',
      },
      {
        q: 'Can you redesign our existing website or product?',
        a: 'Yes — redesigns are a common engagement. It usually starts with an audit of what exists: what’s working, what’s costing you users, and what to keep. Then the redesign is scoped against that evidence rather than taste.',
      },
      {
        q: 'Do you do branding?',
        a: 'Brand identity has been part of client work (DawnPulse and Framework First both included identity). It’s offered as part of website and product engagements rather than as a standalone service — talk to me about what you need.',
      },
    ],
  },
  {
    name: 'Process & working together',
    items: [
      {
        q: 'What does working together look like?',
        a: 'A seven-stage process — Discover, Define, Structure, Design, Prototype, Build, Refine — adapted to your scope. You get regular walkthroughs of real work-in-progress, direct communication with the person doing the work, and decisions explained with their reasoning.',
      },
      {
        q: 'How long does a typical project take?',
        a: 'It depends on scope — a focused design sprint is measured in weeks, a full website or product engagement in a couple of months. Rather than quote a generic number, I scope timeline against your actual project once we’ve talked.',
      },
      {
        q: 'How involved do we need to be?',
        a: 'Present at the decision points, not in the pixels. Expect a kickoff, regular walkthroughs you can actually attend, and fast feedback at key stages. The process is designed so your time goes into decisions, not project management.',
      },
      {
        q: 'What do you need from us to start?',
        a: 'Three things: what you’re building, the problem it solves, and access to whoever understands the user best. Everything else — analytics, brand assets, existing research — helps, but isn’t a prerequisite.',
      },
    ],
  },
  {
    name: 'Commercial',
    items: [
      {
        q: 'How much does a project cost?',
        a: 'Every engagement is scoped individually — cost depends on what you’re building, the timeline and which services are involved. You’ll get a clear, itemised proposal before any work begins, so the number you approve is the number you pay. No surprise invoices.',
      },
      {
        q: 'What engagement models do you offer?',
        a: 'Four: project-based (defined scope and deliverables), design sprints (short, intensive problem-solving), embedded designer (ongoing senior capacity in your team) and advisory (reviews and second-opinion work). The Services page describes each.',
      },
      {
        q: 'Do you require a deposit?',
        a: 'Commercial terms — payment schedule, milestones and any upfront commitment — are set out in the proposal for each engagement and agreed before work starts. You’ll always know the terms before you’re committed.',
      },
    ],
  },
]

function Item({ q, a }: QA) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border-t border-[var(--line)] last:border-b">
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-6 py-6 text-left"
      >
        <span className="text-base font-bold text-[var(--ink)] md:text-lg">{q}</span>
        <span
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border text-lg transition-all duration-300 ${
            open
              ? 'rotate-45 border-[var(--blue-soft)] text-[var(--blue-soft)]'
              : 'border-[var(--line)] text-[var(--paper-dim)]'
          }`}
          aria-hidden
        >
          +
        </span>
      </button>
      <div
        className="grid transition-[grid-template-rows] duration-400 ease-out"
        style={{ gridTemplateRows: open ? '1fr' : '0fr' }}
      >
        <div className="overflow-hidden">
          <p className="max-w-3xl pb-7 text-sm font-normal leading-relaxed text-[var(--paper-dim)] md:text-base">
            {a}
          </p>
        </div>
      </div>
    </div>
  )
}

export default function FaqPage() {
  useEffect(() => {
    initLenis()
  }, [])

  return (
    <Layout>
      <section className="bg-[var(--navy)] px-5 pb-14 pt-20 md:px-10 md:pb-16 md:pt-28">
        <div className="mx-auto max-w-6xl">
          <Fade>
            <p className="eyebrow text-[var(--paper-faint)]">FAQ</p>
            <h1 className="mt-6 max-w-4xl text-5xl font-bold leading-[1.08] tracking-[-0.015em] text-[var(--ink)] md:text-7xl">
              Questions, <span className="accent-text">answered honestly.</span>
            </h1>
            <p className="mt-8 max-w-xl text-base font-normal leading-relaxed text-[var(--paper-dim)] md:text-lg">
              The things clients actually ask before starting. If yours isn't
              here, email{' '}
              <a
                href={mailto('Question')}
                className="font-semibold text-[var(--ink)] underline underline-offset-4"
              >
                {DISPLAY_EMAIL}
              </a>{' '}
              — you'll get a straight answer.
            </p>
          </Fade>
        </div>
      </section>

      <section className="bg-[var(--navy)] px-5 pb-24 md:px-10 md:pb-32">
        <div className="mx-auto max-w-6xl">
          {groups.map((g, gi) => (
            <Fade key={g.name} delay={gi * 0.05} className="mt-14 first:mt-0">
              <h2 className="eyebrow text-[var(--paper-faint)]">{g.name}</h2>
              <div className="mt-5">
                {g.items.map((item) => (
                  <Item key={item.q} {...item} />
                ))}
              </div>
            </Fade>
          ))}

          <Fade delay={0.1} className="mt-16 text-center">
            <p className="text-lg font-bold text-[var(--ink)]">Still deciding?</p>
            <Link to="/contact" className="btn-pill mt-6">
              Start a Project <span aria-hidden>→</span>
            </Link>
          </Fade>
        </div>
      </section>
    </Layout>
  )
}
