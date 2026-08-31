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

/** The questions that decide enquiries — surfaced on the homepage. */
export const homeFaqs: QA[] = [
  faqGroups[0].items[0], // agency or freelancer
  faqGroups[0].items[1], // who works on my project
  faqGroups[1].items[0], // what services
  faqGroups[2].items[1], // how long
  faqGroups[2].items[3], // what do you need to start
  faqGroups[3].items[0], // how much
]
