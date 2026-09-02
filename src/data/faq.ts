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
        q: 'What kind of company is Priyankar P?',
        a: 'An independent design and digital studio — founder-led, deliberately small, working across brand, digital, product, AI and creative. There’s no account layer and no junior bench: the person you talk to is the person who does the work and stands behind it.',
      },
      {
        q: 'Who will actually work on my project?',
        a: 'The founder, personally — from the first conversation to the final deliverable. That’s the point of a small studio: senior attention on the whole engagement, not just the pitch.',
      },
      {
        q: 'Who do you typically work with?',
        a: 'Software consultancies, product companies, startups, scale-ups and enterprise teams — anyone with a complex brand, product or digital problem and the ambition to solve it properly. Specialist capabilities are added when a project needs them.',
      },
      {
        q: 'Where are you based, and do you work remotely?',
        a: 'The studio is remote-first and collaborates across time zones. Working sessions are scheduled to overlap with your team’s day; the specifics are agreed when we scope the engagement.',
      },
      {
        q: 'Do you use AI in your design process?',
        a: 'Openly, yes — for exploration: generating variations, pressure-testing copy, summarising research. AI accelerates the wide part of the funnel. Every decision that shapes your product — structure, flows, hierarchy, what ships — is made and owned by the designer, and every deliverable is checked by hand. You get the speed without the genericness.',
      },
    ],
  },
  {
    name: 'Services & scope',
    items: [
      {
        q: 'What services does the studio offer?',
        a: 'Five categories: Brand (strategy, identity, guidelines), Digital (websites, web applications, frontend), Product (UX research, UX/UI, design systems), AI (AI product design, assistants, workflows) and Creative (campaigns, launch assets, presentations). Most engagements blend several — a product launch might span all five.',
      },
      {
      q: 'Do you only design, or do you also build?',
        a: 'Both, where it helps. Frontend development supports the Digital and Product work — if you need design carried through to implementation, the Design + Build model covers it. If you have an engineering team, the deliverable is design they can build from directly.',
      },
      {
        q: 'Can you redesign our existing website or product?',
        a: 'Yes — redesigns are a common engagement. They usually start with an audit of what exists: what’s working, what’s quietly costing you users, and what’s worth keeping. Redesign without diagnosis is just redecoration.',
      },
      {
        q: 'Do you work with early-stage startups?',
        a: 'Yes — brand, MVP, website and product are a natural combination for an early team, and the studio’s structure keeps that affordable in a way a large agency can’t. What matters is the ambition of the problem, not the size of the company.',
      },
    ],
  },
  {
    name: 'Process & commercials',
    items: [
      {
        q: 'How does an engagement start?',
        a: 'With a conversation, not a proposal template. You describe the problem; you get an honest read on whether the studio is the right fit, and if it is, a written scope with deliverables, timeline and commercials before anything starts.',
      },
      {
        q: 'How much does a project cost?',
        a: 'It depends on scope — a focused audit and a full brand-plus-product engagement are very different things. What you won’t get is a number pulled from thin air: every quote is built from a written scope, agreed before work begins.',
      },
      {
        q: 'How long does a typical project take?',
        a: 'A focused audit or sprint runs in weeks; a brand identity or website typically 4–8 weeks; product design engagements scale with the product. Timelines are agreed in the scope — and progress is visible weekly, not saved for a big reveal.',
      },
      {
        q: 'How do the engagement models work?',
        a: 'Four ways: Project for defined work, Partnership for ongoing design support, Embedded for working inside your existing team, and Design + Build when you need design carried through to frontend implementation. The Services page explains when each fits.',
      },
    ],
  },
]
