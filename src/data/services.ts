export interface Service {
  n: string
  title: string
  /** the client problem this service answers */
  problem: string
  /** what the studio actually does */
  what: string
  deliverables: string[]
  /** what the client walks away with */
  outcome: string
}

/**
 * Service architecture — problem-led.
 * Every claim maps to a real, practiced capability of the studio.
 */
export const services: Service[] = [
  {
    n: '01',
    title: 'UX Research',
    problem: 'You are making product decisions on assumptions, not evidence.',
    what: 'User research, usability evaluation, UX audits and competitive analysis — the discipline of finding out what is actually happening before anyone designs the answer.',
    deliverables: ['Research findings', 'Usability reports', 'UX audit with prioritized issues', 'Competitive analysis'],
    outcome: 'A clear picture of where users struggle and what to fix first — evidence your roadmap can stand on.',
  },
  {
    n: '02',
    title: 'UX Strategy',
    problem: 'The product has grown by accretion — features without a spine.',
    what: 'Product direction, problem definition, information architecture and journey mapping. We pin down the right problem and the structure everything else hangs on.',
    deliverables: ['Product direction', 'Problem definition', 'Information architecture', 'Journey maps'],
    outcome: 'A shared definition of the problem and a structure the whole team can build against.',
  },
  {
    n: '03',
    title: 'Product Design',
    problem: 'The product is powerful, but using it feels like work.',
    what: 'End-to-end UX, interaction design and prototyping for complex, role-heavy software — dashboards, AI tools and B2B platforms designed so users trust what the system tells them.',
    deliverables: ['User flows', 'Wireframes', 'Interactive prototypes', 'Product UI'],
    outcome: 'An experience users can navigate without training — tested before anyone commits to build.',
  },
  {
    n: '04',
    title: 'UX/UI Design',
    problem: 'Screens look assembled, not designed — every release drifts further apart.',
    what: 'Interface design with hierarchy and restraint: typography, spacing, states and edge cases handled with discipline, product-wide. Accessibility treated as design quality, not a checklist.',
    deliverables: ['High-fidelity UI', 'Responsive layouts', 'State & edge-case design', 'Accessibility (WCAG) pass'],
    outcome: 'Interfaces that read clearly, behave predictably and survive contact with real content.',
  },
  {
    n: '05',
    title: 'Design Systems',
    problem: 'Every new screen re-decides the last hundred.',
    what: 'UI foundations, components, patterns and documentation that keep growing teams shipping consistently — and shorten design-to-development on every release after.',
    deliverables: ['UI foundations & tokens', 'Component library', 'Pattern documentation', 'Adoption guidance'],
    outcome: 'A system that keeps the hundredth screen as considered as the first.',
  },
  {
    n: '06',
    title: 'Website & Digital Experience',
    problem: 'The website gets traffic and returns silence.',
    what: 'Site strategy, UX and UI carried through to responsive implementation. Websites and digital experiences that load fast, read clearly and turn visitors into enquiries.',
    deliverables: ['Site strategy & structure', 'Conversion-focused UX', 'Responsive UI', 'Implementation'],
    outcome: 'A digital experience built around your users and your business goals — not a poster.',
  },
]
