export interface Note {
  slug: string
  tag: string
  title: string
  body: string
  /** the full piece — short by design, published as written */
  piece?: string[]
}

/**
 * Studio insights — short, opinionated notes from real practice.
 * Answer-first: the opening sentence of each body directly answers its title.
 */
export const notes: Note[] = [
  {
    slug: 'ai-beyond-the-chatbot',
    tag: 'AI Design',
    title: 'Designing AI products beyond the chatbot',
    body: 'Most AI products fail on trust before they fail on capability. A chat window is not a design strategy. The real work is intent, context and control: what the system claims, how confident it is, what the user can verify, and what happens when it’s wrong. Design the feedback loop, not the prompt.',
    piece: [
      'Most AI products fail on trust before they fail on capability. The model is rarely the problem; the interface around it is. A chat window — a blank box that accepts anything and explains nothing — is not a design strategy. It is the absence of one.',
      'The real work is intent, context and control. Intent: helping the user say what they actually want, through structure rather than guesswork — constraints, examples, sensible defaults. Context: showing what the system knows and is using, so output never arrives from nowhere. Control: making confidence visible — what the system claims, how sure it is, what the user can check, and what happens when it’s wrong.',
      'That last part is where most products go silent. An AI feature that cannot say "I’m not sure" teaches users to stop believing it entirely. Calibration beats confidence: a system that shows its reasoning at the moment of doubt earns more trust than one that performs certainty.',
      'So design the feedback loop, not the prompt. Every AI interaction should end with the user knowing three things: what just happened, why, and what they can do about it. Get those right and the chatbot becomes one tool among many — not the whole product wearing a text box as a costume.',
    ],
  },
  {
    slug: 'enterprise-software-complicated',
    tag: 'Enterprise UX',
    title: 'Why enterprise software becomes unnecessarily complicated',
    body: 'Enterprise software gets complicated by accretion, not by necessity. Every feature ships for a reason; none of them leave. Complexity never disappears — it moves. Bad design pushes it onto the user; good design absorbs it into structure, defaults and sequencing. The craft is deciding where complexity lives.',
    piece: [
      'Enterprise software gets complicated by accretion, not by necessity. Every feature ships for a reason — a big client asked, a competitor had it, a quarter needed a launch. None of them ever leave. The interface becomes a museum of other people’s urgency.',
      'Here is the uncomfortable part: complexity never disappears. It moves. When a team "simplifies" by hiding options behind menus and modals, the complexity hasn’t gone anywhere — it has been pushed onto the user, who now hunts for what used to be visible. Bad design relocates complexity onto the person least equipped to carry it.',
      'Good design absorbs complexity instead. It goes into structure: an information architecture that groups by the user’s task, not the org chart. Into defaults: the eighty-percent path pre-selected, so routine work takes three clicks instead of eleven. Into sequencing: advanced capability revealed at the moment of need, not stacked on the first screen.',
      'The craft is deciding where complexity lives. Put it in the system — in rules, migrations, and design decisions made once — rather than in the daily experience of the people who use the product. That is a harder engineering conversation and a quieter interface. It is also the only kind of simplification that survives the next big client request.',
    ],
  },
  {
    slug: 'design-systems-constraints',
    tag: 'Design Systems',
    title: 'When design systems become constraints',
    body: 'A design system is a promise about the future — that the hundredth screen gets designed as carefully as the first. But a system that can’t be questioned becomes a cage. Components are the easy part; the governance — what may bend, and who decides — is the real design work.',
    piece: [
      'A design system is a promise about the future: that the hundredth screen will be designed as carefully as the first, by people who weren’t in the room for either. That promise is worth keeping. The trouble starts when the system forgets it is a promise and starts behaving like a law.',
      'A system that can’t be questioned becomes a cage. You see it when a team ships a worse experience because the "correct" component didn’t fit, or when every request for a variation dies in a backlog labelled "governance." Consistency was the goal; uniformity is what got shipped. Users can tell the difference — the product stops feeling considered and starts feeling administered.',
      'Components are the easy part. A button library is a weekend of work compared to the real design problem: governance. What may bend? Who decides? How does a pattern earn its way in, and how does it retire? A healthy system has an explicit answer to all four — usually some version of "bend locally, propose globally, decide quickly."',
      'The test I use: a design system should make the right thing easy and the wrong thing possible-but-visible. If it makes the right thing merely mandatory, it will be worked around — and a system that gets worked around is documentation of what used to be true, not a tool for what comes next.',
    ],
  },
  {
    slug: 'products-teams-can-scale',
    tag: 'Product Design',
    title: 'Designing products teams can actually scale',
    body: 'Products fail to scale twice: once in the architecture, once in the interface. Design that scales is patterns, not pages — a screen designed to be re-derived, not re-decided. If your team is re-deciding button styles, you’re paying design debt on every release.',
    piece: [
      'Products fail to scale twice: once in the architecture, once in the interface. Engineering teams plan for the first. Almost nobody plans for the second — until a fifteen-person team ships slower than a five-person one did.',
      'The symptom is re-deciding. Every new screen triggers the same old questions: which button, which spacing, which empty state, which words. None of these decisions are hard; making them fifty times is what’s hard. Design debt doesn’t announce itself. It just shows up as meetings.',
      'Design that scales is patterns, not pages. A page is designed once and rots. A pattern — a defined way the product handles a form, a list, a confirmation, an error — is designed once and re-derived forever. The screen a junior designer ships in week two should be recognizably the same product as the one the founder sketched, without anyone checking.',
      'The measure is simple: if your team is still re-deciding button styles, you’re paying design debt on every release. Write the decisions down as patterns, name them, and let the product inherit them. Scale stops being a hiring problem and starts being a property of the system.',
    ],
  },
  {
    slug: 'ux-strategy-before-ui',
    tag: 'UX Strategy',
    title: 'What UX strategy should solve before UI begins',
    body: 'UI is where undecided strategy goes to hide. Before a screen is drawn, someone has to state the problem plainly enough to build against: who it’s for, what they’re trying to do, and what success looks like. Everything after that is execution; everything before it is the work.',
    piece: [
      'UI is where undecided strategy goes to hide. When a team can’t agree on what the product is for, the argument re-emerges as a debate about button placement. The screen becomes the proxy war for a decision nobody made.',
      'Before a screen is drawn, someone has to state the problem plainly enough to build against. Who it’s for — one person, described concretely, not a segment. What they’re trying to do — one job, in their words. What success looks like — a change in their behavior, not a metric about ours. Three sentences. If they take a workshop to produce, the workshop is worth it; if they can’t be produced at all, no interface will save the project.',
      'This is the part teams skip because it doesn’t look like design. There’s nothing to show, no artifact to react to. But every hour spent here is recovered fivefold in the UI phase, where "what should this screen do" already has an answer and the conversation can be about how well it does it.',
      'Everything after those three sentences is execution — craft, taste, iteration. Everything before them is the work. Strategy isn’t a phase that precedes design; it’s the part of design where the outcome is actually decided.',
    ],
  },
]
