export interface ServiceFaq {
  q: string
  a: string
}

export interface Service {
  n: string
  slug:
    | 'ai-ml-experience'
    | 'product-design'
    | 'saas-branding'
    | 'design-systems'
    | 'ux-design-audit'
    | 'website-design-development'
    | 'ux-diagnostic'
  title: string
  /** unique page banner headline */
  hero: string
  /** hero sub-headline — who it's for and what happens next */
  sub: string
  tagline: string
  /** primary CTA label — describes the visitor's next action */
  cta: string
  /** the client problems this service answers */
  problems: string[]
  /** what I solve / offer within the service */
  solve: string[]
  deliverables: string[]
  /** process steps */
  process: string[]
  /** "Who this is for" — visitor self-qualification */
  whoFor: string[]
  /** how the engagement works */
  engagement: string
  /** closing CTA line */
  finalCta: string
  faqs: ServiceFaq[]
  /** step chain for the visual system */
  chain: string[]
  /** small system glyph for navigation/menu visuals */
  mark: 'layers' | 'cursor' | 'swatch' | 'nodes' | 'palette' | 'grid' | 'search'
}

/**
 * Services navigation entries (mega-menu / mobile accordion).
 * The six public-facing services; every link is a real service page.
 */
export type NavMark = 'nodes' | 'chart' | 'layers' | 'cursor' | 'search' | 'grid' | 'org'

export interface NavService {
  title: string
  desc: string
  to: string
  mark: NavMark
}

export const navServices: NavService[] = [
  {
    title: 'AI/ML Experience',
    desc: 'Designing AI features around human intent, trust, feedback and control.',
    to: '/services/ai-ml-experience',
    mark: 'nodes',
  },
  {
    title: 'Product Design',
    desc: 'Complex products, made clear.',
    to: '/services/product-design',
    mark: 'layers',
  },
  {
    title: 'SaaS Branding',
    desc: 'Brand strategy, identity and guidelines for SaaS and product companies.',
    to: '/services/saas-branding',
    mark: 'grid',
  },
  {
    title: 'Design Systems',
    desc: 'Systematized so the hundredth screen is as considered as the first.',
    to: '/services/design-systems',
    mark: 'grid',
  },
  {
    title: 'UX Design & Audit',
    desc: 'UX research and UX/UI design for complex software — reviewed, prototyped and validated.',
    to: '/services/ux-design-audit',
    mark: 'cursor',
  },
  {
    title: '2-Week UX Diagnostic',
    desc: 'A fixed two-week diagnostic of your core workflows, with a prioritized roadmap.',
    to: '/services/ux-diagnostic',
    mark: 'search',
  },
  {
    title: 'Website Design & Development',
    desc: 'Complete website design and frontend development, from structure to launch.',
    to: '/services/website-design-development',
    mark: 'layers',
  },
]

/**
 * The six services — each one a sales page with its own angle.
 * No invented metrics, clients or testimonials.
 */
export const services: Service[] = [
  {
    n: '01',
    slug: 'ai-ml-experience',
    title: 'AI/ML Experience',
    mark: 'nodes',
    hero: 'AI that people can actually understand and use.',
    sub: 'I design interfaces that help people understand results, review suggestions and stay in control when working with AI-powered products.',
    tagline: 'Make AI useful, understandable and trustworthy.',
    cta: 'Discuss Your AI Feature',
    problems: [
      'Unclear AI behavior',
      'Low trust in the output',
      'Poor feedback and correction loops',
      'AI disconnected from real workflows',
      'Too much complexity for the user',
    ],
    solve: [
      'AI UX',
      'Human-AI workflows',
      'AI assistants',
      'AI dashboards',
      'Recommendations',
      'Conversational experiences',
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
      'A focused sprint to make one AI workflow trustworthy, or folded into a broader product engagement. Starts with a short consultation to understand the product.',
    finalCta: 'Have an AI feature users don’t trust?',
    faqs: [
      {
        q: 'Do you build the AI models?',
        a: 'No — I design the experience around them. The intent, context, transparency, feedback and control that make an AI feature usable and trustworthy.',
      },
      {
        q: 'Can you work with our existing AI feature?',
        a: 'Yes. Most engagements start from something that already works technically and needs to become understandable and controllable for the people using it.',
      },
    ],
    chain: ['User', 'AI', 'Response', 'Human Decision'],
  },
  {
    n: '02',
    slug: 'product-design',
    title: 'Product Design',
    mark: 'layers',
    hero: 'Make your product easier to use.',
    sub: 'I turn user needs and business requirements into clear workflows, useful features and well-structured interfaces.',
    tagline: 'Turn complicated product problems into clear experiences.',
    cta: 'Discuss Your Product',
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
      'A defined project with a written scope — deliverables, timeline and commercials agreed before anything starts. The right shape for a redesign, an MVP or a launch.',
    finalCta: 'Describe the product problem. I’ll give you an honest read.',
    faqs: [
      {
        q: 'Do you only design, or also build?',
        a: 'Both, where it helps. Frontend development supports the product work; if you have an engineering team, the deliverable is design they can build from directly.',
      },
      {
        q: 'How does an engagement start?',
        a: 'With a conversation, not a proposal template. You describe the problem, you get an honest read on whether the studio is the right fit, and if it is, a written scope.',
      },
    ],
    chain: ['Problem', 'Users', 'Structure', 'Design', 'Prototype'],
  },
  {
    n: '03',
    slug: 'saas-branding',
    title: 'SaaS Branding',
    mark: 'swatch',
    hero: 'A clear identity for your business.',
    sub: 'Visual identities and brand assets that help businesses communicate consistently across digital and printed materials.',
    tagline: 'Build a brand that works across product, website and marketing.',
    cta: 'Discuss Your Brand & Site',
    problems: [
      'Generic positioning',
      'Weak visual identity',
      'Inconsistent brand across touchpoints',
      'Brand disconnected from the product',
    ],
    solve: [
      'Positioning and brand direction',
      'Visual identity systems',
      'Product branding',
      'Website and marketing expression',
    ],
    deliverables: [
      'Brand direction',
      'Visual identity',
      'Logo',
      'Typography',
      'Color',
      'Guidelines',
      'Product branding',
    ],
    process: ['Position', 'Define', 'Create', 'Apply', 'Systemize'],
    whoFor: [
      'SaaS companies whose story has outgrown how they look',
      'Teams preparing for a launch, a rebrand or a funding round',
      'Products whose marketing and interface don’t look like the same company',
    ],
    engagement:
      'Typically a defined project, strategy to guidelines in four to eight weeks, with a written scope agreed before anything starts.',
    finalCta: 'If the brand no longer matches the product, it’s time.',
    faqs: [
      {
        q: 'Is this just a logo project?',
        a: 'No. The logo is one output. The work is positioning, identity and the rules that keep a hundred applications consistent — from the pitch deck to the product UI.',
      },
      {
        q: 'Can the identity extend into our product?',
        a: 'Yes — product branding is a core deliverable, so the identity connects the website, the marketing and the interface instead of stopping at the logo.',
      },
    ],
    chain: ['Positioning', 'Identity', 'Website', 'Product', 'Marketing'],
  },
  {
    n: '04',
    slug: 'design-systems',
    title: 'Design Systems',
    mark: 'grid',
    hero: 'Consistency across every screen.',
    sub: 'Reusable components, interface patterns and design guidelines that help teams build consistent products and maintain them over time.',
    tagline: 'Create a consistent product foundation that scales.',
    cta: 'Discuss Your Design System',
    problems: [
      'Inconsistent UI',
      'Repeated work across teams',
      'Slow design-to-development',
      'Accessibility gaps',
      'Hard-to-maintain interfaces',
    ],
    solve: [
      'Design tokens and foundations',
      'Component libraries',
      'Patterns and documentation',
      'Accessibility foundations',
      'Figma libraries your team builds from directly',
    ],
    deliverables: [
      'Tokens',
      'Components',
      'Patterns',
      'Documentation',
      'Figma libraries',
      'Accessibility foundations',
    ],
    process: ['Audit', 'Foundations', 'Components', 'Patterns', 'Document', 'Scale'],
    whoFor: [
      'Product teams where every new screen is designed from scratch',
      'Companies scaling from one designer to a team',
      'Engineering-led teams who need design clarity they can build from',
    ],
    engagement:
      'A defined project that audits what exists, builds the foundations and documents the system — or ongoing system ownership alongside a design partnership.',
    finalCta: 'Tired of designing the same screen twice?',
    faqs: [
      {
        q: 'We already have a component library. Can you work with it?',
        a: 'Yes. The audit stage covers what exists — the system is built around what you have, fixing inconsistency rather than starting over for its own sake.',
      },
      {
        q: 'Will developers be able to use it?',
        a: 'That’s the point. Tokens, documentation and Figma libraries are produced so engineering can build from them directly, without guessing.',
      },
    ],
    chain: ['Tokens', 'Components', 'Patterns', 'Screens', 'Product'],
  },
  {
    n: '05',
    slug: 'ux-design-audit',
    title: 'UX Design & Audit',
    mark: 'search',
    hero: 'Find what makes your product harder to use.',
    sub: 'A focused review of navigation, workflows and interface usability, with practical recommendations to help you prioritise improvements.',
    tagline: 'Find what’s confusing. Fix what matters.',
    cta: 'Request a UX Audit',
    problems: [
      'Users getting stuck',
      'Too many steps in key flows',
      'Confusing navigation',
      'Poor hierarchy',
      'Inconsistent interactions',
      'Accessibility issues',
    ],
    solve: [
      'UX audit of your product or website',
      'Usability and workflow review',
      'UX/UI design for the fixes that matter',
      'Improvement roadmap',
    ],
    deliverables: [
      'UX findings report',
      'Severity-ranked problems',
      'Annotated screens',
      'Recommendations',
      'Prioritized fix roadmap',
    ],
    process: ['Explore', 'Identify', 'Prioritize', 'Recommend', 'Review'],
    whoFor: [
      'Teams who know something isn’t working but can’t pinpoint what',
      'Products about to invest in a redesign that should be evidence-based',
      'Founders who want a senior read before committing budget',
    ],
    engagement:
      'A fixed-scope, paid engagement — quoted in writing after a short initial consultation, before anything starts. It runs over two to four weeks depending on the size of the product: a review of your key screens and journeys, then a written report with annotated screens, usability findings ranked by severity, and a prioritized roadmap of what to fix first. The report stands on its own — your team can act on it in-house or continue with the studio into design work.',
    finalCta: 'Know something isn’t working? Find out what.',
    faqs: [
      {
        q: 'Is the audit free?',
        a: 'No — it’s a professional paid service, because the output is real work: findings, prioritized problems, annotated screens and a roadmap. The short initial consultation is simply to understand your project.',
      },
      {
        q: 'What happens after the audit?',
        a: 'You decide. The roadmap stands on its own — fix it in-house, or continue with the studio into design work. Either way, you know what to fix first and why.',
      },
    ],
    chain: ['Explore', 'Find', 'Prioritize', 'Recommend', 'Improve'],
  },
  {
    n: '07',
    slug: 'ux-diagnostic',
    title: '2-Week SaaS UX Diagnostic',
    mark: 'search',
    hero: 'A senior read on your product, in two weeks.',
    sub: 'A fixed-scope diagnostic of your SaaS product’s key workflows — usability findings, prioritized recommendations and an improvement roadmap you can act on immediately.',
    tagline: 'Two weeks. One clear picture of what to fix first.',
    cta: 'Request a 2-Week UX Diagnostic',
    problems: [
      'Activation or onboarding drop-off you can’t explain',
      'Users not reaching the product’s core value',
      'Key workflows taking too many steps',
      'A redesign being planned without evidence of what’s actually broken',
      'Conflicting internal opinions about what to fix first',
    ],
    solve: [
      'Workflow review of your core user journeys',
      'Heuristic and usability evaluation of key screens',
      'Accessibility and consistency checks',
      'Prioritized recommendations ranked by impact and effort',
      'An improvement roadmap your team can execute',
    ],
    deliverables: [
      'Written diagnostic report',
      'Annotated screens of the key workflows',
      'Severity-ranked usability findings',
      'Prioritized recommendations',
      'A phased improvement roadmap',
      'A walkthrough call covering every finding',
    ],
    process: ['Scope the journeys', 'Review the workflows', 'Rank the findings', 'Roadmap', 'Walkthrough'],
    whoFor: [
      'SaaS founders who want a senior outside read before investing in a redesign',
      'Heads of Product who need evidence to settle what to fix first',
      'Teams with a working product and an activation or usability problem they can’t pin down',
    ],
    engagement:
      'A defined two-week engagement. Week one: we agree the three to five core workflows to review, then I evaluate them against usability, accessibility and consistency standards. Week two: findings are ranked by impact and effort and turned into a phased roadmap, delivered as a written report with annotated screens and closed out with a walkthrough call. The commercial proposal is tailored to your product and scope and agreed in writing before anything starts. The report stands on its own — act on it in-house or continue with the studio into design work.',
    finalCta: 'Want to know what to fix first?',
    faqs: [
      {
        q: 'How is this different from the UX audit?',
        a: 'The diagnostic is the fixed two-week format: agreed workflows, a defined timeline and a roadmap at the end. The broader audit service covers larger products or ongoing review needs and is scoped accordingly.',
      },
      {
        q: 'What do you need from us?',
        a: 'Access to the product (a demo account is enough), a short call to agree the workflows in scope, and one stakeholder available for the walkthrough at the end.',
      },
      {
        q: 'Are the findings tied to business outcomes?',
        a: 'Findings are tied to the workflows you care about — activation, onboarding, task completion. I don’t invent impact numbers; the report shows what’s blocking users and what to fix first, and your own metrics tell you what that’s worth.',
      },
    ],
    chain: ['Scope', 'Review', 'Rank', 'Roadmap', 'Walkthrough'],
  },
  {
    n: '06',
    slug: 'website-design-development',
    title: 'Website Design & Development',
    mark: 'cursor',
    hero: 'Websites that communicate your value.',
    sub: 'Complete website design and frontend development — messaging structure, page design and a fast, accessible, responsive build, delivered by the same hands.',
    tagline: 'Websites designed and built to communicate clearly.',
    cta: 'Discuss Your Website',
    problems: [
      'The site doesn’t explain the product clearly',
      'Visitors don’t become enquiries',
      'The website lags behind the business it represents',
      'Pages are slow, fragile or hard to update',
      'What gets designed never matches what ships',
    ],
    solve: [
      'Messaging and page structure',
      'Website UX and high-fidelity UI design',
      'Responsive frontend development',
      'Performance and accessibility',
      'Launch support and handoff',
    ],
    deliverables: [
      'Site architecture',
      'Wireframes',
      'High-fidelity UI design',
      'Responsive frontend build',
      'Performance & accessibility pass',
      'Launch & handoff documentation',
    ],
    process: ['Discover', 'Structure', 'Design', 'Build', 'Launch'],
    whoFor: [
      'Companies whose website should be winning work, not just existing',
      'Founders launching a new product or repositioning an existing one',
      'Teams whose site has fallen behind the product it sells',
    ],
    engagement:
      'A defined project with a written scope — design and frontend development by the same hands, so what gets designed is exactly what ships. Deliverables, timeline and commercials agreed before anything starts.',
    finalCta: 'Your website should be winning work. Let’s make it.',
    faqs: [
      {
        q: 'Do you only design, or also build?',
        a: 'Both. This service covers the complete website — structure, design and the frontend build — so there is no gap between the approved design and the shipped site. If you have your own developers, the design handoff stands on its own.',
      },
      {
        q: 'How is this different from product design?',
        a: 'Product design covers your application — the workflows, features and interfaces your users work in. This service covers the website that sells it. Many engagements blend both; the written scope defines exactly which.',
      },
    ],
    chain: ['Message', 'Structure', 'Design', 'Build', 'Launch'],
  },
]
