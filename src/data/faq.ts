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
        q: 'Who will actually work on my project?',
        a: 'The founder, personally, from the first conversation to the final deliverable. That’s the point of working with one senior designer: senior attention on the whole engagement, not just the pitch.',
      },
      {
        q: 'What kind of studio is this?',
        a: 'An independent product design practice: one senior designer working across product design, UX strategy, SaaS branding and design systems. There’s no account layer and no junior bench: the person you talk to is the person who does the work and stands behind it.',
      },
      {
        q: 'Who do you typically work with?',
        a: 'Product companies, startups, scale-ups and enterprise teams: anyone with a complicated product and the ambition to fix it properly. Specialist capabilities are added when a project needs them.',
      },
    ],
  },
  {
    name: 'Services & scope',
    items: [
      {
        q: 'What services does the studio offer?',
        a: 'Three categories: Product Design (UX research, workflows, interfaces, design systems, developer handoff), UX Design and Audit, and Websites & Brand Design (brand identity, website UX/UI and frontend implementation). The 2-Week UX Diagnostic is available as a separate, clearly scoped service. Most engagements blend more than one; the scope defines exactly which.',
      },
      {
        q: 'Where should we start?',
        a: 'Usually with the product audit. It finds what’s actually wrong before anyone spends money fixing it, and its roadmap stands on its own whether or not we work together afterwards. If you already know what needs designing, we can start with a project directly. For a rough sense of the stakes first, the workflow friction calculator on the Tools page estimates what an abandoned workflow costs each month.',
      },
      {
        q: 'Do you only design, or do you also build?',
        a: 'Both, where it helps. Frontend development supports the product work. If you have an engineering team, the deliverable is design they can build from directly.',
      },
      {
        q: 'Can you redesign our existing product?',
        a: 'Yes, and redesigns usually start with an audit of what exists: what’s working, what’s quietly costing you users, and what’s worth keeping. Redesign without diagnosis is just redecoration.',
      },
    ],
  },
  {
    name: 'Process & commercials',
    items: [
      {
        q: 'How does an engagement start?',
        a: 'With a conversation, not a proposal template. You describe the problem; you get an honest read on whether I’m the right fit, and if I am, a written scope with deliverables, timeline and commercials before anything starts.',
      },
      {
        q: 'How much does a project cost?',
        a: 'It depends on scope: a focused audit and a full product redesign are very different things. What you won’t get is a number pulled from thin air: every quote is built from a written scope, agreed before work begins.',
      },
      {
        q: 'How long does a typical project take?',
        a: 'A focused audit runs in weeks; a brand identity or website typically 4 to 8 weeks; product design engagements scale with the product. Timelines are agreed in the scope, and progress is visible weekly, not saved for a big reveal.',
      },
      {
        q: 'How do the engagement models work?',
        a: 'Three ways: Audit to find what is wrong, Project to design what needs to change, and Partnership for ongoing senior design support. Most clients move through them in that order, but you can start wherever your problem is.',
      },
    ],
  },
]
