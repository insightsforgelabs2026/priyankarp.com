export interface Service {
  n: string
  slug: 'product' | 'digital' | 'brand' | 'ai' | 'creative'
  title: string
  /** hierarchy tier — product is the core business, digital secondary, brand supporting */
  tier: 'primary' | 'secondary' | 'supporting' | 'specialization'
  /** unique page banner headline */
  hero: string
  tagline: string
  /** the client problem this category answers */
  problem: string
  /** what the studio actually does */
  what: string
  deliverables: string[]
  /** typical engagement shape */
  engagement: string
  /** what the client walks away with */
  outcome: string
  /** complexity -> clarity chain for the visual system */
  chain: string[]
}

/**
 * Service architecture — product-first (brief §2/§28).
 * Product is the core business; Digital is secondary; Brand supports.
 * AI and Creative are specializations, not peers — AI folds into Product
 * engagements, Creative extends Brand. Never presented as equal services.
 */
export const services: Service[] = [
  {
    n: '01',
    slug: 'product',
    title: 'Product',
    tier: 'primary',
    hero: 'Complex products, made clear.',
    tagline: 'Product design for SaaS, B2B and enterprise software.',
    problem: 'The product is powerful, but using it feels like work — every release adds capability and subtracts clarity.',
    what: 'Product strategy, UX research and UX/UI design for complex software — SaaS, B2B and enterprise products, AI features, dashboards and multi-role workflows. Prototyped and validated before anyone commits to build, and systematized so the hundredth screen is as considered as the first.',
    deliverables: ['Product strategy', 'UX research', 'UX/UI design', 'Product redesign', 'MVP design', 'SaaS & B2B products', 'Enterprise software', 'Dashboards & data-heavy products', 'Complex workflows', 'Prototyping', 'Design systems', 'Design QA'],
    engagement: 'Audit, Sprint, Project, Partnership or Embedded — depending on whether you need a diagnosis, a focused fix, an end-to-end redesign or ongoing senior design capacity.',
    outcome: 'A product experience users can navigate without training — and a design system that keeps it coherent as it grows.',
    chain: ['Problem', 'Workflow', 'Interface', 'System'],
  },
  {
    n: '02',
    slug: 'digital',
    title: 'Digital',
    tier: 'secondary',
    hero: 'From first click to final interaction.',
    tagline: 'Websites and digital experiences built to be used.',
    problem: 'The website gets traffic and returns silence — visitors arrive, look, and leave without acting.',
    what: 'Website strategy, design and frontend implementation: structure, interface, interaction and responsive experience carried from the first sitemap to production code. Design and build sit in the same hand, so nothing is lost in translation.',
    deliverables: ['Website strategy', 'Website UX/UI', 'SaaS websites', 'Landing pages', 'Web applications', 'Web experiences', 'Frontend development', 'Design-to-code'],
    engagement: 'Project-based, or Design + Build when implementation is included.',
    outcome: 'A fast, accessible digital experience built around your users and your business goals — not a poster.',
    chain: ['Structure', 'Interface', 'Interaction', 'Experience'],
  },
  {
    n: '03',
    slug: 'brand',
    title: 'Brand',
    tier: 'supporting',
    hero: 'Make the idea recognizable.',
    tagline: 'Identity that survives contact with every touchpoint.',
    problem: 'The company has outgrown how it looks — the story is bigger than the identity telling it.',
    what: 'Brand strategy and identity systems: the thinking, the mark, the typography, the color logic and the rules that keep a hundred applications consistent. Strategy first — the visual identity is the strategy made visible.',
    deliverables: ['Brand identity', 'Visual identity', 'Product branding', 'Visual systems', 'Brand guidelines', 'Typography', 'Color systems', 'Launch & marketing assets', 'Presentations'],
    engagement: 'Typically a defined project — strategy to guidelines in 4–8 weeks.',
    outcome: 'An identity system your team can apply without guessing — consistent from the pitch deck to the product.',
    chain: ['Strategy', 'Identity', 'Expression', 'System'],
  },
  {
    n: '04',
    slug: 'ai',
    title: 'AI',
    tier: 'specialization',
    hero: 'Make intelligence useful.',
    tagline: 'A specialization of product design — AI features designed around human intent, not model output.',
    problem: 'The AI works, but people don’t trust it — they can’t tell what it did, why, or what happens next.',
    what: 'AI product design as a serious product-design discipline: intent, context, trust, transparency, feedback and control. Interfaces for AI assistants, workflows and dashboards where the human stays in charge of the decision.',
    deliverables: ['AI product design', 'AI UX', 'AI interfaces', 'AI assistants', 'AI workflows', 'AI dashboards', 'AI prototypes', 'Human + AI interaction'],
    engagement: 'Usually folded into a Product engagement — or a focused sprint to make one AI workflow trustworthy.',
    outcome: 'AI experiences people can verify, correct and rely on — designed for decision-making, not demos.',
    chain: ['Intent', 'Context', 'Intelligence', 'Response', 'Decision', 'Action'],
  },
  {
    n: '05',
    slug: 'creative',
    title: 'Creative',
    tier: 'specialization',
    hero: 'Give ideas a visual language.',
    tagline: 'A specialization of brand design — the identity, carried beyond the product.',
    problem: 'The product looks considered; everything around it doesn’t — campaigns, launches and social drift off-system.',
    what: 'Campaign and marketing design in the same visual system as the brand and product: launch assets, presentations and campaign formats that extend the identity instead of improvising around it.',
    deliverables: ['Campaign design', 'Product launch assets', 'Marketing assets', 'Digital advertising', 'Infographics', 'Presentation design'],
    engagement: 'Project-based per campaign or launch, or ongoing support alongside a Partnership.',
    outcome: 'Every public artifact — from a launch post to an investor deck — recognizably the same company.',
    chain: ['Idea', 'Story', 'Expression', 'Distribution'],
  },
]
