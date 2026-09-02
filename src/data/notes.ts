export interface Note {
  tag: string
  title: string
  body: string
}

/**
 * Studio insights — short, opinionated notes from real practice.
 * Answer-first: the opening sentence of each body directly answers its title.
 */
export const notes: Note[] = [
  {
    tag: 'AI Design',
    title: 'Designing AI products beyond the chatbot',
    body: 'Most AI products fail on trust before they fail on capability. A chat window is not a design strategy. The real work is intent, context and control: what the system claims, how confident it is, what the user can verify, and what happens when it’s wrong. Design the feedback loop, not the prompt.',
  },
  {
    tag: 'Enterprise UX',
    title: 'Why enterprise software becomes unnecessarily complicated',
    body: 'Enterprise software gets complicated by accretion, not by necessity. Every feature ships for a reason; none of them leave. Complexity never disappears — it moves. Bad design pushes it onto the user; good design absorbs it into structure, defaults and sequencing. The craft is deciding where complexity lives.',
  },
  {
    tag: 'Design Systems',
    title: 'When design systems become constraints',
    body: 'A design system is a promise about the future — that the hundredth screen gets designed as carefully as the first. But a system that can’t be questioned becomes a cage. Components are the easy part; the governance — what may bend, and who decides — is the real design work.',
  },
  {
    tag: 'Product Design',
    title: 'Designing products teams can actually scale',
    body: 'Products fail to scale twice: once in the architecture, once in the interface. Design that scales is patterns, not pages — a screen designed to be re-derived, not re-decided. If your team is re-deciding button styles, you’re paying design debt on every release.',
  },
  {
    tag: 'UX Strategy',
    title: 'What UX strategy should solve before UI begins',
    body: 'UI is where undecided strategy goes to hide. Before a screen is drawn, someone has to state the problem plainly enough to build against: who it’s for, what they’re trying to do, and what success looks like. Everything after that is execution; everything before it is the work.',
  },
]
