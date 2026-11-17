export interface ServiceFaq {
  q: string
  a: string
}

export interface Service {
  n: string
  slug:
    | 'product-strategy'
    | 'saas-enterprise-ux'
    | 'ai-product-design'
    | 'design-systems'
    | 'ux-optimisation'
  title: string
  /** unique page banner headline */
  hero: string
  /** hero sub-headline, who it's for and what happens next */
  sub: string
  tagline: string
  /** primary CTA label, describes the visitor's next action */
  cta: string
  /** the client problems this service answers */
  problems: string[]
  /** what we solve / offer within the service */
  solve: string[]
  deliverables: string[]
  /** process steps */
  process: string[]
  /** who this is for, visitor self-qualification */
  whoFor: string[]
  /** how the engagement works */
  engagement: string
  /** closing CTA line */
  finalCta: string
  faqs: ServiceFaq[]
  /** step chain for the visual system */
  chain: string[]
  /** small system glyph for navigation/menu visuals */
  mark: 'layers' | 'cursor' | 'swatch' | 'nodes' | 'palette' | 'grid' | 'search' | 'chart'
}

/** Services navigation entries (mega-menu / mobile accordion). */
export type NavMark = 'nodes' | 'chart' | 'layers' | 'cursor' | 'search' | 'grid' | 'org'

export interface NavService {
  title: string
  desc: string
  to: string
  mark: NavMark
}

export const navServices: NavService[] = [
  {
    title: 'Product Strategy',
    desc: 'Decide what to build, in what order, and why.',
    to: '/services/product-strategy',
    mark: 'chart',
  },
  {
    title: 'SaaS & Enterprise UX',
    desc: 'Complex products, made clear.',
    to: '/services/saas-enterprise-ux',
    mark: 'layers',
  },
  {
    title: 'AI Product Design',
    desc: 'AI features people understand, trust and control.',
    to: '/services/ai-product-design',
    mark: 'nodes',
  },
  {
    title: 'Design Systems',
    desc: 'One component language across every team and product.',
    to: '/services/design-systems',
    mark: 'grid',
  },
  {
    title: 'UX Optimisation',
    desc: 'Find what is costing you users. Fix what matters first.',
    to: '/services/ux-optimisation',
    mark: 'search',
  },
]

/**
 * The five services, each one a sales page with its own angle.
 * No invented metrics, clients or testimonials.
 */
export const services: Service[] = [
  {
    n: '01',
    slug: 'product-strategy',
    title: 'Product Strategy',
    mark: 'chart',
    hero: 'Build the right thing before you build it well.',
    sub: 'Positioning, roadmap and scope decisions for SaaS products, made with senior product and design judgement before budget goes into development.',
    tagline: 'Decide what to build, in what order, and why.',
    cta: 'Book a free intro call',
    problems: [
      'A roadmap driven by requests, not evidence',
      'Features shipped that users never adopt',
      'Unclear positioning against competitors',
      'Scope that grows faster than the team',
      'Investment decisions made without user insight',
    ],
    solve: [
      'Product discovery and opportunity mapping',
      'User and market research synthesis',
      'Positioning and value proposition definition',
      'Roadmap prioritisation by impact and effort',
      'MVP definition and scope control',
    ],
    deliverables: [
      'Discovery findings report',
      'Positioning and messaging framework',
      'Prioritised product roadmap',
      'MVP or phase-one scope definition',
      'Success criteria per initiative',
    ],
    process: ['Discover', 'Synthesise', 'Position', 'Prioritise', 'Define'],
    whoFor: [
      'Founders shaping a product before committing development budget',
      'Product leaders who need evidence to align stakeholders on direction',
      'Teams preparing a major build or repositioning and wanting the scope right first',
    ],
    engagement:
      'A defined strategy engagement with a written scope. It runs over two to six weeks depending on the questions at stake: stakeholder and user research, synthesis, then a working session to agree positioning and priorities. The output is a roadmap and scope your team can execute immediately, with us or with your own designers.',
    finalCta: 'Not sure what to build next?',
    faqs: [
      {
        q: 'How is this different from a UX audit?',
        a: 'An audit evaluates a product that exists. Strategy decides what should exist: which problems are worth solving, for whom, in what order. Many clients run strategy first, then move into SaaS and Enterprise UX for the design work.',
      },
      {
        q: 'What do we walk away with?',
        a: 'A written, prioritised roadmap and scope, grounded in research evidence, plus the reasoning behind every decision. It is built to be executed, not presented once and shelved.',
      },
    ],
    chain: ['Research', 'Insight', 'Position', 'Roadmap', 'Scope'],
  },
  {
    n: '02',
    slug: 'saas-enterprise-ux',
    title: 'SaaS & Enterprise UX',
    mark: 'layers',
    hero: 'Make your product easier to use.',
    sub: 'Clarify complex workflows, organise information and create interfaces that help people get things done, from MVP to multi-role enterprise platforms.',
    tagline: 'Clear experiences for complicated product problems.',
    cta: 'Book a free intro call',
    problems: [
      'Confusing workflows',
      'Poor navigation',
      'Feature overload',
      'Difficult onboarding',
      'Weak information architecture',
    ],
    solve: [
      'Product strategy and UX research',
      'User flows and information architecture',
      'Wireframes, UI and prototypes',
      'Onboarding and core workflow redesign',
      'Product redesigns and MVPs',
    ],
    deliverables: [
      'Product strategy',
      'UX research',
      'User flows',
      'Information architecture',
      'Wireframes',
      'UI design',
      'Prototypes',
    ],
    process: ['Discover', 'Define', 'Structure', 'Design', 'Validate'],
    whoFor: [
      'SaaS and B2B teams whose product has outgrown its original design',
      'Founders shaping an MVP before development',
      'Enterprise teams dealing with multi-role, high-density software',
    ],
    engagement:
      'A defined project with a written scope. Deliverables, timeline and commercials are agreed before anything starts. The right shape for a redesign, an MVP or a launch.',
    finalCta: 'Describe the product problem. We will give you an honest read.',
    faqs: [
      {
        q: 'Do you only design, or also build?',
        a: 'Both, where it helps. Frontend development supports the product work; if you have an engineering team, the deliverable is design they can build from directly.',
      },
      {
        q: 'How does an engagement start?',
        a: 'With a free intro call, not a proposal template. You describe the problem, you get an honest read on fit, and if it fits, a written scope.',
      },
    ],
    chain: ['Problem', 'Users', 'Structure', 'Design', 'Prototype'],
  },
  {
    n: '03',
    slug: 'ai-product-design',
    title: 'AI Product Design',
    mark: 'nodes',
    hero: 'Make AI products easier to understand and trust.',
    sub: 'Design AI-powered experiences that communicate clearly, support human judgement and give people control over important decisions.',
    tagline: 'AI features people understand, trust and control.',
    cta: 'Book a free intro call',
    problems: [
      'Unclear AI behavior',
      'Low trust in the output',
      'Poor feedback and correction loops',
      'AI disconnected from real workflows',
      'Too much complexity for the user',
    ],
    solve: [
      'AI interaction design',
      'AI output presentation',
      'Human review and approval',
      'AI-assisted workflows',
      'Error, uncertainty and recovery states',
      'Human control over AI-assisted actions',
    ],
    deliverables: [
      'AI UX strategy',
      'Human-AI interaction flows',
      'AI interfaces',
      'Trust, feedback and control patterns',
      'Interactive prototypes',
      'Design documentation',
    ],
    process: ['Understand', 'Define', 'Design', 'Validate'],
    whoFor: [
      'Product teams adding AI features to an existing product',
      'Founders building an AI-first product',
      'Teams whose AI works technically but confuses users',
    ],
    engagement:
      'A focused sprint to make one AI workflow trustworthy, or folded into a broader product engagement. It starts with a free intro call to understand the product and where AI sits in it.',
    finalCta: 'Have an AI feature users don’t trust?',
    faqs: [
      {
        q: 'Do you build the AI models?',
        a: 'No, we design the experience around them. The intent, context, transparency, feedback and control that make an AI feature usable and trustworthy.',
      },
      {
        q: 'Can you work with our existing AI feature?',
        a: 'Yes. Most engagements start from something that already works technically and needs to become understandable and controllable for the people using it.',
      },
    ],
    chain: ['User', 'AI', 'Response', 'Human Decision'],
  },
  {
    n: '04',
    slug: 'design-systems',
    title: 'Design Systems',
    mark: 'grid',
    hero: 'One component language across every team and product.',
    sub: 'A documented, buildable design system that keeps design consistent, speeds up development and stops every team reinventing the same components.',
    tagline: 'Design once. Ship consistently everywhere.',
    cta: 'Book a free intro call',
    problems: [
      'The same component designed five different ways',
      'Design and code drifting further apart each release',
      'Slow, inconsistent feature delivery',
      'Onboarding new designers and developers takes months',
      'Accessibility handled ad hoc, or not at all',
    ],
    solve: [
      'UI audit and component inventory',
      'Design tokens: color, type, spacing, elevation',
      'Component library design and documentation',
      'Usage guidelines and governance',
      'Developer-ready specs aligned with the codebase',
    ],
    deliverables: [
      'Component inventory and audit',
      'Design token system',
      'Documented component library',
      'Usage and contribution guidelines',
      'Accessibility standards per component',
      'Adoption roadmap for your teams',
    ],
    process: ['Audit', 'Tokenise', 'Design', 'Document', 'Roll out'],
    whoFor: [
      'Products with multiple teams shipping inconsistent interfaces',
      'Companies scaling design beyond one or two designers',
      'Engineering leaders who want design they can build from directly',
    ],
    engagement:
      'A defined project with a written scope. We audit what exists, define the token and component architecture, design and document the library, and support your teams through adoption. Built to be maintained by your team after handoff.',
    finalCta: 'Tired of every screen looking slightly different?',
    faqs: [
      {
        q: 'Do you implement the system in code?',
        a: 'The design system is specified to be buildable directly, with tokens and states documented per component. Where it helps, frontend implementation support is available as part of the scope.',
      },
      {
        q: 'How do we keep it alive after handoff?',
        a: 'Governance is part of the deliverable: contribution rules, versioning guidance and an adoption roadmap, so the system stays a living tool rather than a one-off artifact.',
      },
    ],
    chain: ['Audit', 'Tokens', 'Components', 'Docs', 'Adoption'],
  },
  {
    n: '05',
    slug: 'ux-optimisation',
    title: 'UX Optimisation',
    mark: 'search',
    hero: 'Find what is costing you users. Fix what matters first.',
    sub: 'A structured review of your product’s key workflows, with severity-ranked findings and a prioritised roadmap of what to fix first. Available as a fixed two-week diagnostic.',
    tagline: 'Two weeks. One clear picture of what to fix first.',
    cta: 'Book a free intro call',
    problems: [
      'Users getting stuck',
      'Activation or onboarding drop-off you can’t explain',
      'Too many steps in key flows',
      'Confusing navigation',
      'Inconsistent interactions',
      'Accessibility issues',
    ],
    solve: [
      'UX audit of your product or website',
      'Usability and workflow review',
      'Heuristic and accessibility evaluation',
      'Prioritized recommendations ranked by impact and effort',
      'UX/UI design for the fixes that matter',
    ],
    deliverables: [
      'Written findings report',
      'Annotated screens of the key workflows',
      'Severity-ranked usability findings',
      'Prioritized recommendations',
      'A phased improvement roadmap',
      'A walkthrough call covering every finding',
    ],
    process: ['Scope', 'Review', 'Rank', 'Roadmap', 'Walkthrough'],
    whoFor: [
      'Teams who know something isn’t working but can’t pinpoint what',
      'SaaS founders who want a senior outside read before investing in a redesign',
      'Heads of Product who need evidence to settle what to fix first',
    ],
    engagement:
      'The fixed two-week diagnostic is the usual starting point: week one, we agree the three to five core workflows to review and evaluate them against usability, accessibility and consistency standards; week two, findings are ranked by impact and effort and turned into a phased roadmap, delivered as a written report with annotated screens and closed with a walkthrough call. Broader audits for larger products are scoped accordingly. The report stands on its own: act on it in-house or continue with us into design work.',
    finalCta: 'Know something isn’t working? Find out what.',
    faqs: [
      {
        q: 'What do you need from us?',
        a: 'Access to the product (a demo account is enough), a short call to agree the workflows in scope, and one stakeholder available for the walkthrough at the end.',
      },
      {
        q: 'What happens after the review?',
        a: 'You decide. The roadmap stands on its own. Fix it in-house, or continue with us into design work. Either way, you know what to fix first and why.',
      },
    ],
    chain: ['Scope', 'Review', 'Rank', 'Roadmap', 'Walkthrough'],
  },
]
