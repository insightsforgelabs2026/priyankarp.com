export interface CaseStep {
  n: string
  name: string
  desc: string
}

export interface Project {
  slug: string
  name: string
  url: string
  category: string
  tagline: string
  result: string
  scope: string[]
  year: string
  role: string
  deliverables: string[]
  overview: string
  challenge: string
  approach: { title: string; desc: string }[]
  process: CaseStep[]
  outcomes: { value: string; label: string }[]
  shots: string[]
  theme: {
    card: string
    ink: string
    sub: string
    accent: string
    chip: string
  }
}

export const projects: Project[] = [
  {
    slug: 'dawnpulse',
    name: 'DawnPulse',
    url: 'https://www.dawnpulse.org/',
    category: 'SaaS · Marketing Analytics',
    tagline: 'Plain-English marketing analytics & daily reporting',
    result: 'From dashboard fatigue to a 60-second daily briefing',
    scope: ['Brand Identity', 'UX Strategy', 'Website Design', 'Product UX'],
    year: '2025 — Ongoing',
    role: 'Lead Product & UX Designer',
    deliverables: ['Brand system', 'UX research', 'Marketing site', 'Product flows', 'Design system'],
    overview:
      'DawnPulse turns messy marketing data — Shopify, Mailchimp, GA4, ERP exports — into one plain-English paragraph every morning. No dashboards to configure, no analyst required. The studio designed the brand, the marketing website and the end-to-end product experience.',
    challenge:
      'Marketing operators drown in dashboards they never asked for. The insight exists in their data, but it is buried behind configuration, filters and chart-junk. DawnPulse needed a brand and product experience that felt like the antithesis of enterprise BI — calm, opinionated and readable in sixty seconds. The design challenge: make an analytics product that people with no analytics background trust at first glance.',
    approach: [
      {
        title: 'Narrative-first UX',
        desc: 'The entire experience is built around one artifact — the morning briefing. Every screen either delivers it or sets it up. That constraint shaped the information architecture of both the site and the product.',
      },
      {
        title: 'Brand as proof of concept',
        desc: 'The dawn-inspired identity — dark canvas, warm amber signal, generous type — demonstrates the product promise before a single feature is explained: complex data, delivered calmly.',
      },
      {
        title: 'Zero-configuration onboarding',
        desc: 'Connect by API, forward an email, or upload a CSV. Three paths, one outcome — designed so the first briefing arrives before motivation fades.',
      },
    ],
    process: [
      {
        n: '01',
        name: 'Analyze',
        desc: 'Audited incumbent analytics tools and interviewed operators to validate the core pain: insight exists, attention does not. The briefing format was validated against real morning routines.',
      },
      {
        n: '02',
        name: 'Identify',
        desc: 'Mapped the critical events — connect a source, receive first briefing, act on an insight — and defined the jobs-to-be-done for founders, operators and marketing leads separately.',
      },
      {
        n: '03',
        name: 'Create',
        desc: 'Explored low-fidelity concepts for the briefing layout, ingestion flows and site narrative. Tested density vs. readability trade-offs until the 60-second read held up on mobile.',
      },
      {
        n: '04',
        name: 'Validate',
        desc: 'High-fidelity prototypes reviewed with the founding team and pilot users. Metric cards, forecasting language and empty states were refined until first-time readers parsed them unaided.',
      },
      {
        n: '05',
        name: 'Deliver',
        desc: 'Shipped brand guidelines, the marketing site, product UI mockups and a component library — documented so the team extends the system without design debt.',
      },
    ],
    outcomes: [
      { value: '60s', label: 'Daily read time by design' },
      { value: '03', label: 'Zero-config ingestion paths' },
      { value: '01', label: 'Paragraph — the whole interface' },
    ],
    shots: ['dawnpulse-hero', 'dawnpulse-1', 'dawnpulse-2'],
    theme: {
      card: 'bg-[#0b0906]',
      ink: 'text-[#f5efe6]',
      sub: 'text-[#a89f8f]',
      accent: 'text-[#f5a623]',
      chip: 'border-[#3a3226] text-[#c9bda7]',
    },
  },
  {
    slug: 'frameworkfirst',
    name: 'Framework First',
    url: 'https://www.frameworkfirst.site/',
    category: 'EdTech · Learning Platform',
    tagline: 'Learn when to use each framework — not just how',
    result: '30 courses structured into a four-stage learning system',
    scope: ['Brand Identity', 'UX Architecture', 'Website Design', 'Design System'],
    year: '2025 — Ongoing',
    role: 'Lead Product & UX Designer',
    deliverables: ['Brand system', 'Information architecture', 'Marketing site', 'Course UX', 'Component library'],
    overview:
      'Framework First Academy teaches analysts and operators the judgment layer most courses skip — when to use each framework. Thirty courses organized across four stages: Diagnose, Automate, Manage, Deliver. The studio designed the brand, the site and the learning experience end to end.',
    challenge:
      'Online learning is a sea of interchangeable course grids. Framework First\'s real differentiator — sequencing judgment, not just content — is abstract and hard to communicate in a hero section. The design had to make "a problem enters, delivered value exits" tangible: a system you can see, not a claim you have to believe.',
    approach: [
      {
        title: 'The system is the design',
        desc: 'The four-stage model became the organizing principle of the entire IA — homepage, course catalog and curriculum pages all mirror Diagnose → Automate → Manage → Deliver.',
      },
      {
        title: 'Editorial authority',
        desc: 'A blueprint-inspired visual language — precision grid, serif italics, engineered blue — positions the academy as a practitioner\'s reference, not another course marketplace.',
      },
      {
        title: 'Dual-audience UX',
        desc: 'Every stage speaks to students and senior operators simultaneously — content blocks pair "learning your first framework" with "the skill senior job descriptions ask for first."',
      },
    ],
    process: [
      {
        n: '01',
        name: 'Analyze',
        desc: 'Reviewed competing academies and course platforms. The gap was consistent: content everywhere, judgment nowhere. Validated the four-stage framing with the founding team.',
      },
      {
        n: '02',
        name: 'Identify',
        desc: 'Mapped the learner journey from "problem lands on desk" to "delivered value" and identified the two core personas — the student and the senior operator — each needing a different entry point.',
      },
      {
        n: '03',
        name: 'Create',
        desc: 'Wireframed the stage-based navigation, course detail patterns and the decision-map lead magnet. Explored typographic systems that carry both editorial warmth and technical precision.',
      },
      {
        n: '04',
        name: 'Validate',
        desc: 'Prototype-tested the catalog with target users — could they find the right stage for a real problem in under 30 seconds? Iterated on stage labeling and course cards until they could.',
      },
      {
        n: '05',
        name: 'Deliver',
        desc: 'Shipped the brand, marketing site and a component library covering course cards, stage navigation and curriculum templates — ready for the team to scale to new courses.',
      },
    ],
    outcomes: [
      { value: '30', label: 'Courses in a single coherent system' },
      { value: '04', label: 'Stages mirroring real work' },
      { value: '02', label: 'Audiences, one experience' },
    ],
    shots: ['frameworkfirst-hero', 'frameworkfirst-1', 'frameworkfirst-2'],
    theme: {
      card: 'bg-[#f7f9ff]',
      ink: 'text-[#101c3d]',
      sub: 'text-[#5a6a95]',
      accent: 'text-[#1f4fd6]',
      chip: 'border-[#c9d6f7] text-[#3d52a6]',
    },
  },
]

export const getProject = (slug: string) => projects.find((p) => p.slug === slug)
