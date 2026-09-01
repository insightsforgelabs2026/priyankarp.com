export interface QA {
  q: string
  a: string
}

export interface FaqGroup {
  name: string
  items: QA[]
}

export const faqGroups: FaqGroup[] = [
  {
    name: 'About the studio',
    items: [
      {
        q: 'Is Priyankar P an agency or a freelancer?',
        a: 'Neither, in the usual sense. It’s an independent design studio — one senior designer, founder-led, across the whole engagement. There’s no account layer and no junior bench, but no single-skill ceiling either: strategy, UX, UI and front-end all sit in the same place.',
      },
      {
        q: 'Who will actually work on my project?',
        a: 'Priyankar, personally — from the first conversation to the final deliverable. That’s the point of the studio model: the person you talk to is the person who does the work and stands behind it.',
      },
      {
        q: 'Where are you based, and do you work remotely?',
        a: 'The studio is remote-first and collaborates across time zones. Working sessions are scheduled to overlap with your team’s day; the specifics are agreed when we scope the engagement.',
      },
      {
        q: 'Do you use AI in your design process?',
        a: 'Openly, yes — for exploration: generating variations, pressure-testing copy, summarising research. AI accelerates the wide part of the funnel. Every decision that shapes your product — structure, flows, hierarchy, what ships — is made and owned by a designer with 20 years of judgment, and every deliverable is checked by hand. You get the speed without the genericness.',
      },
    ],
  },
  {
    name: 'Services & scope',
    items: [
      {
        q: 'What services does the studio offer?',
        a: 'Six: UX Design, UI Design, Websites, Digital Products, Design Systems and Design Engineering. Most engagements blend several — a website project usually spans strategy, UX, UI and build. The Services page breaks each one down.',
      },
      {
        q: 'Do you only design, or do you also build?',
        a: 'Both, where it helps. Design engineering — high-fidelity prototyping and front-end implementation — is a core part of the practice. If you have an engineering team, the deliverable is design they can build from directly, with nothing lost in translation.',
      },
      {
        q: 'Can you redesign our existing website or product?',
        a: 'Yes — redesigns are a common engagement. They usually start with an audit of what exists: what’s working, what’s quietly costing you users, and what’s worth keeping. The redesign is then scoped against that evidence, not taste.',
      },
      {
        q: 'Do you do branding?',
        a: 'Brand identity has been part of client work — DawnPulse and Framework First both included it. I offer it as part of website and product engagements rather than standalone, because identity earns its keep in the interface, not in a PDF. Tell me what you need.',
      },
    ],
  },
  {
    name: 'Process & working together',
    items: [
      {
        q: 'What does working together look like?',
        a: 'A six-stage approach — Discover, Define, Explore, Design, Validate, Deliver — with an understand → explore → test → refine loop inside every stage. Expect regular walkthroughs of real work-in-progress, direct communication with the person doing the work, and every significant decision explained with its reasoning.',
      },
      {
        q: 'How long does a typical project take?',
        a: 'It depends on scope — a focused design sprint is measured in weeks, a full website or product engagement in a couple of months. I won’t quote a generic number; the timeline is scoped against your actual project once we’ve talked, and it’s in the proposal.',
      },
      {
        q: 'How involved do we need to be?',
        a: 'Present at the decision points, not in the pixels. Expect a kickoff, walkthroughs you can actually attend, and fast feedback at the stages that matter. Your time goes into decisions, not project management.',
      },
      {
        q: 'What do you need from us to start?',
        a: 'Three things: what you’re building, the problem it solves, and access to whoever understands your users best. Everything else — analytics, brand assets, existing research — helps, but none of it is a prerequisite.',
      },
      {
        q: 'What happens if something goes wrong mid-project?',
        a: 'The structure is designed so a problem can never compound silently. Work is delivered in weekly milestones you can inspect as it happens — not revealed at the end. You own every file from day one, so nothing is ever held hostage. And either side can pause or stop at a milestone boundary: you only ever pay for work already delivered and approved. If I’m ever unable to continue, you keep everything — designs, code, documentation — in a state another senior designer can pick up.',
      },
    ],
  },
  {
    name: 'Commercial',
    items: [
      {
        q: 'How much does a project cost?',
        a: 'Every engagement is scoped individually — cost depends on what you’re building, the timeline and the services involved. You’ll receive a clear, itemised proposal before any work begins, and the number you approve is the number you pay. No surprise invoices.',
      },
      {
        q: 'What engagement models do you offer?',
        a: 'Four: project-based (defined scope and deliverables), design sprints (short, intensive problem-solving), an embedded designer (ongoing senior capacity in your team) and advisory (reviews and second opinions). The Services page describes each.',
      },
      {
        q: 'Do you require a deposit?',
        a: 'Commercial terms — payment schedule, milestones and any upfront commitment — are set out in the proposal and agreed before work starts. You always know the terms before you’re committed to them.',
      },
    ],
  },
]

/** The questions that decide enquiries — surfaced on the homepage. */
export const homeFaqs: QA[] = [
  faqGroups[0].items[0], // agency or freelancer
  faqGroups[0].items[1], // who works on my project
  faqGroups[1].items[0], // what services
  faqGroups[2].items[1], // how long
  faqGroups[2].items[3], // what do you need to start
  faqGroups[3].items[0], // how much
]
