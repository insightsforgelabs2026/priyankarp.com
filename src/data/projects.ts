export interface CaseStep {
  n: string
  name: string
  desc: string
}

/**
 * Case-study storytelling sections. Both projects follow the same fifteen-part
 * product-design structure (Project Overview to Reflection), rendered on the
 * page as seven chapters; sections that
 * don't apply to a project are omitted rather than padded. Every fact is
 * drawn from the live products (dawnpulse.org, frameworkfirst.site) or from
 * the project's real engagement record, nothing is invented.
 */
export type StorySection =
  | { kind: 'context'; n: string; label: string; title: string; body: string[] }
  | { kind: 'statement'; n: string; label: string; text: string }
  | { kind: 'text'; n: string; label: string; title: string; body: string[] }
  | { kind: 'points'; n: string; label: string; title: string; intro?: string; items: { title: string; desc: string }[]; dark?: boolean }
  | { kind: 'flow'; n: string; label: string; title: string; intro?: string; steps: { title: string; desc: string }[] }
  | { kind: 'image'; n: string; label: string; shot: number; alt: string; caption: string; notes?: { label: string; text: string }[] }
  | { kind: 'outcomes'; n: string; label: string }
  | { kind: 'next'; n: string; label: string; title: string; body: string }

/**
 * Per-project case-study theming. One brand system, two identities:
 * DawnPulse reads as precise client-product work (dark masthead, restrained
 * surface plates, tighter measure); Framework First reads as an editorial
 * learning product (light masthead, tinted warm plates, generous measure).
 */
export interface CaseStudyTheme {
  /** masthead treatment: dark band (client product) or light editorial (own venture) */
  masthead: 'dark' | 'light'
  /** section classes behind screenshot plates */
  plate: string
  /** whether plate sections sit on a dark ground (drives text/label colours) */
  plateDark: boolean
  /** prose measure (max-width class) for text sections */
  measure: string
  /** measure for the big challenge statement */
  statementMeasure: string
}

export interface Project {
  slug: string
  name: string
  url: string
  category: string
  /** live product URL shown on listing cards, only when publicly accessible */
  liveUrl?: string
  tagline: string
  /** Benefit-led one-line project statement for the case-study masthead */
  lead: string
  /** Homepage card description, approved practice copy */
  homeDesc: string
  result: string
  scope: string[]
  /** filter categories, from the brief's five service categories */
  cats: ('Brand' | 'Digital' | 'Product' | 'Creative')[]
  role: string
  deliverables: string[]
  overview: string
  challenge: string
  approach: { title: string; desc: string }[]
  process: CaseStep[]
  outcomes: { value: string; label: string }[]
  shots: string[]
  story: StorySection[]
  caseTheme: CaseStudyTheme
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
    category: 'Client product, SaaS, Marketing Analytics',
    liveUrl: 'https://www.dawnpulse.org/',
    tagline: 'The independent audit layer for marketing data',
    lead: 'Every platform cross-checked overnight, one plain-English briefing each morning: the day’s marketing answer in sixty seconds, with no dashboard to configure.',
    homeDesc: 'Marketing analytics translated into one plain-English briefing every morning, cross-checked nightly across every platform, graded with a Data Health Score, read in sixty seconds.',
    result: 'From dashboards that grade their own homework to an independent audit with a morning briefing read in sixty seconds',
    scope: ['Brand Identity', 'UX Strategy', 'Website Design', 'Product UX'],
    cats: ['Brand', 'Digital', 'Product'],
    role: 'Lead Product & UX Designer',
    deliverables: ['Brand system', 'UX research', 'Marketing site', 'Product flows', 'Design system'],
    overview:
      'DawnPulse is the independent audit layer for marketing data. Every night it cross-checks ads, email, SEO, analytics, commerce, payments, CRM and offline events against each other, grades data reliability A to F with a Data Health Score, and sends one plain-English briefing each morning, what changed, what you can trust, and the one thing to do next. I designed the brand, the marketing website and the full product experience.',
    challenge:
      'Marketing operators drown in dashboards they never asked for. The insight exists in their data, but it is buried behind configuration, filters and chart-junk. DawnPulse needed a brand and product experience that felt like the antithesis of enterprise BI: calm, opinionated and readable in sixty seconds. The design challenge: make an analytics product that people with no analytics background trust at first glance.',
    approach: [
      {
        title: 'Narrative-first UX',
        desc: 'The entire experience is built around one artifact, the morning briefing. Every screen either delivers it or sets it up. That constraint shaped the information architecture of both the site and the product.',
      },
      {
        title: 'Brand as proof of concept',
        desc: 'The dawn-inspired identity (dark canvas, warm amber signal, generous type) demonstrates the product promise before a single feature is explained: complex data, delivered calmly.',
      },
      {
        title: 'Zero-configuration onboarding',
        desc: 'Connect by API, forward an email, or upload a CSV. Three paths, one outcome, designed so the first briefing arrives before motivation fades.',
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
        desc: 'Mapped the critical events (connect a source, receive first briefing, act on an insight) and defined the jobs-to-be-done for founders, operators and marketing leads separately.',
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
        desc: 'Shipped brand guidelines, the marketing site, product UI mockups and a component library, documented so the team extends the system without design debt.',
      },
    ],
    outcomes: [
      { value: '60s', label: 'Read-time design target for the morning briefing' },
      { value: '6', label: 'One-click platform connections, Shopify, Mailchimp, HubSpot, Klaviyo, Stripe, WooCommerce' },
      { value: '3', label: 'Zero-configuration ingestion paths: connect, forward, upload' },
    ],
    shots: ['dawnpulse-hero', 'dawnpulse-1', 'dawnpulse-2', 'dawnpulse-3'],
    story: [
      {
        kind: 'context', n: '01', label: 'Project overview', title: 'The independent audit layer for marketing data',
        body: [
          'DawnPulse reads every platform a marketing operation runs on, ads, email, SEO, analytics, commerce, payments, CRM and offline events, and cross-checks them against each other overnight. Each morning it delivers one plain-English briefing: what changed, why it changed, what you can trust, and the one thing to do next.',
          'I designed the brand, the marketing website and the full product experience: brand system, UX research, marketing site, product flows and a design system the team extends without me.',
        ],
      },
      {
        kind: 'context', n: '02', label: 'Business context', title: 'Built for operators, not analysts',
        body: [
          'DawnPulse serves founders, operators and marketing leads running on stacks like Shopify, WooCommerce, Mailchimp, HubSpot, Klaviyo and Stripe, people who need the answer, not another dashboard to configure.',
          'It is a daily-briefing SaaS: value has to arrive every morning or the subscription dies. That made the first briefing the most important screen in the product, the design had to get a new user to that first read before motivation faded.',
        ],
      },
      { kind: 'statement', n: '03', label: 'The challenge', text: 'Marketing operators drown in dashboards they never asked for. The insight exists in their data, but it is buried behind configuration, filters and chart-junk. DawnPulse needed a brand and product experience that felt like the antithesis of enterprise BI: calm, opinionated and readable in sixty seconds. The design challenge: make an analytics product that people with no analytics background trust at first glance.' },
      {
        kind: 'points', n: '04', label: 'User problems', title: 'The information was there, but finding it took too long',
        intro: 'Before any screen was drawn, the existing experience was taken apart: the tools operators actually use, and where those tools spend their users’ patience.',
        items: [
          { title: 'Configuration before answers', desc: 'Incumbent analytics tools ask for setup, filters and chart choices before they give anything back. The user does the analyst’s job first.' },
          { title: 'Chart-junk over clarity', desc: 'Dashboards optimized for looking complete, not for being read. The morning question, “what happened and what do I do?”, goes unanswered.' },
          { title: 'Analyst-shaped tools, non-analyst users', desc: 'The people who need the insight most (founders, operators, marketing leads) are exactly the people enterprise BI was never designed for.' },
        ],
      },
      {
        kind: 'points', n: '05', label: 'Discovery & research', title: 'Validate the pain before designing the cure',
        items: [
          { title: 'Incumbent audit', desc: 'Audited the analytics tools operators already use to confirm where the friction lives: configuration, filters and chart-junk, not the data itself.' },
          { title: 'Operator interviews', desc: 'Interviewed operators to validate the core pain: the insight exists in their data, the attention to extract it does not.' },
          { title: 'Routine validation', desc: 'Tested the plain-English briefing format against real morning routines; it had to earn its place in the first minutes of the day.' },
        ],
      },
      {
        kind: 'points', n: '06', label: 'Key insights', title: 'Three findings shaped everything after',
        dark: true,
        items: [
          { title: 'Attention is the scarce resource', desc: 'The data was never the problem. The product wins by giving the morning back, not by adding another dashboard to check.' },
          { title: 'Three events matter', desc: 'Connect a source, receive the first briefing, act on an insight. Every design decision was measured against these critical events.' },
          { title: 'One product, three readers', desc: 'Founders, operators and marketing leads read the same briefing with different jobs-to-be-done, defined separately and served by one format.' },
        ],
      },
      {
        kind: 'points', n: '07', label: 'UX strategy', title: 'One artifact, honest by design',
        intro: 'The problem definition became a constraint the whole product could be designed against.',
        items: [
          { title: 'One artifact at the centre', desc: 'Deliver the day’s marketing insight as one plain-English briefing, readable in sixty seconds. Every screen either delivers it or sets it up, nothing else earns a place.' },
          { title: 'Honest by design', desc: 'Projections are shown as expected ranges, never promises, and the interface says so. Unrated data layers are shown as unrated, never guessed. Trust is the feature.' },
          { title: 'Critical events outrank everything', desc: 'Connect, first briefing, first action. Secondary features wait their turn; the path to the first morning read is protected from every other priority.' },
        ],
      },
      {
        kind: 'text', n: '08', label: 'Information architecture', title: 'Every screen delivers the briefing, or sets it up',
        body: [
          'That single rule shaped the IA of both the product and the site. The product has no dashboard section to get lost in: the briefing is the home screen, and everything else is a source, a setting or a score.',
          'The marketing site mirrors the same argument in the same order, How It Works, Tools, Pricing, so the website is the product’s reasoning made public, not a brochure hung next to it.',
        ],
      },
      {
        kind: 'flow', n: '09', label: 'User flows', title: 'Three ways in, one morning out',
        intro: 'Ingestion was designed as three zero-configuration paths that all end at the same first briefing, because a daily product dies if the data pipeline needs a data engineer.',
        steps: [
          { title: 'Connect', desc: 'One-click connections: Shopify, Mailchimp, HubSpot, Klaviyo, Stripe, WooCommerce. Each new connection pulls up to three years of history automatically.' },
          { title: 'Forward', desc: 'Platforms without a direct integration auto-forward their email reports, Meta Ads, Google Ads, GA4, LinkedIn Ads, to a personal DawnPulse address. Set once, data flows by itself.' },
          { title: 'Upload', desc: 'Any CSV, Excel or JSON export works. If a tool can email or export a report, DawnPulse can read it, and the briefing names the missing export when part of the story is absent.' },
          { title: 'Cross-check', desc: 'Every night the layers are checked against each other and graded A to F with the Data Health Score: attribution honesty, tracking integrity, freshness, completeness, channel efficiency, forecast reliability.' },
          { title: 'Brief', desc: 'One plain-English briefing each morning: what changed, why it changed, what you can trust, and the one thing to do next.' },
        ],
      },
      {
        kind: 'text', n: '10', label: 'Wireframes & exploration', title: 'The messy middle, on purpose',
        body: [
          'Low-fidelity concepts came first: briefing layouts, ingestion flows and the site narrative were sketched, compared and thrown away in volume. Nothing was precious at this stage; the goal was to surface the wrong answers early.',
          'The hardest trade-off was density versus readability. More data per glance always looked impressive and always broke the sixty-second read. Concepts were iterated until the briefing held up on a phone screen, in one scroll, without a chart in sight.',
        ],
      },
      {
        kind: 'text', n: '11', label: 'UI design & design system', title: 'Calm is a design decision',
        body: [
          'The dawn-inspired identity, dark canvas, warm amber signal, generous type, demonstrates the product promise before a single feature is explained: complex data, delivered calmly. The brand is the proof of concept.',
          'Metric cards, forecasting language and empty states were designed to be parsed unaided by non-analysts, then shipped as a documented component library so the team extends the system without design debt.',
        ],
      },
      { kind: 'image', n: '11', label: 'UI design & design system', shot: 3, alt: 'DawnPulse, seven-day projections shown as honest ranges', caption: 'Next week, before it happens: every key metric gets a seven-day projection with a likely range around it. An expected range, not a promise, and the interface says so.' },
      {
        kind: 'text', n: '12', label: 'Prototyping & interactions', title: 'Tested with the people who would use it',
        body: [
          'High-fidelity prototypes were reviewed with the founding team and pilot users. The question was never “do you like it” but “can you parse this unaided, first time, in the morning.”',
          'Metric cards, forecasting language and empty states were refined until first-time readers understood them without explanation. Anything that needed a tour was redesigned, not documented.',
        ],
      },
      { kind: 'image', n: '13', label: 'Final solution', shot: 1, alt: 'DawnPulse, the morning briefing experience', caption: 'The briefing is the interface: one plain-English read of the day, designed to be finished in sixty seconds.',
        notes: [
          { label: 'What I changed', text: 'Replaced the configurable dashboard with a single written briefing. No filters, no chart-junk, nothing to set up before value arrives.' },
          { label: 'Why', text: 'Operators trust prose they can finish in sixty seconds more than charts they have to interpret. The design optimizes for being read, not explored.' },
        ] },
      { kind: 'image', n: '13', label: 'Final solution', shot: 2, alt: 'DawnPulse Data Health Score, graded A to F across six layers', caption: 'The Data Health Score grades data reliability layer by layer, attribution honesty, tracking integrity, freshness, completeness, channel efficiency, forecast reliability. Unrated layers are shown, never guessed.' },
      { kind: 'outcomes', n: '14', label: 'What shipped' },
      {
        kind: 'text', n: '15', label: 'Reflection', title: 'What this project confirmed',
        body: [
          'The strongest decision was also the hardest to sell early: removing the dashboard entirely. It held because it came from the problem definition, not from taste. Once “a sixty-second written briefing” was agreed as the goal, the configurable dashboard had no argument left.',
          'The constraint that shaped everything (one artifact, three readers) is a pattern that repeats in most B2B products. Defining the critical events first made every later decision faster, and it is now a fixed step in how I run Define.',
        ],
      },
      { kind: 'next', n: '', label: 'Next case study', title: '', body: '' },
    ],
    caseTheme: {
      masthead: 'dark',
      plate: 'bg-[var(--surface)]',
      plateDark: false,
      measure: 'max-w-2xl',
      statementMeasure: 'max-w-3xl',
    },
    theme: {
      card: 'bg-[#0b0906]',
      ink: 'text-[#f5efe6]',
      sub: 'text-[#a89f8f]',
      accent: 'text-[#f5a623]',
      chip: 'border-[#3a3226] text-[#c9bda7]',
    },
  },
  {
    slug: 'framework-first',
    name: 'Framework First',
    url: 'https://www.frameworkfirst.site/',
    category: 'Own venture, EdTech, Learning Platform',
    liveUrl: 'https://www.frameworkfirst.site/',
    tagline: 'Learn when each framework fits, not only how it works.',
    lead: 'Thirty courses structured around the question that decides real work: which framework fits this situation, taught as judgment you can practice.',
    homeDesc: 'Thirty courses, four stages and one question, which framework fits this situation? A text-first learning platform for working professionals, designed from first principle to shipped product.',
    result: '30 courses structured into a four-stage learning system',
    scope: ['Brand Identity', 'UX Architecture', 'Website Design', 'Design System'],
    cats: ['Brand', 'Digital', 'Product'],
    role: 'Lead Product & UX Designer',
    deliverables: ['Brand system', 'Information architecture', 'Marketing site', 'Course UX', 'Component library'],
    overview:
      'Framework First Academy teaches analysts and operators the judgment layer most courses skip: when to use each framework. Thirty courses organized across four stages: Diagnose, Automate, Manage, Deliver. I designed the brand, the site and the complete learning experience.',
    challenge:
      'Online learning is a sea of interchangeable course grids. Framework First’s real differentiator, sequencing judgment rather than just content, is abstract and hard to communicate in a hero section. The design had to make “a problem enters, delivered value exits” tangible: a system you can see, not a claim you have to believe.',
    approach: [
      {
        title: 'The system is the design',
        desc: 'The four-stage model became the organizing principle of the entire IA: homepage, course catalog and curriculum pages all mirror Diagnose, Automate, Manage and Deliver.',
      },
      {
        title: 'Editorial authority',
        desc: 'A blueprint-inspired visual language (precision grid, serif italics, engineered blue) positions the academy as a practitioner’s reference, not another course marketplace.',
      },
      {
        title: 'Dual-audience UX',
        desc: 'Every stage speaks to students and senior operators simultaneously. Content blocks pair “learning your first framework” with “the skill senior job descriptions ask for first.”',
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
        desc: 'Mapped the learner journey from “problem lands on desk” to “delivered value” and identified the two core personas, the student and the senior operator, each needing a different entry point.',
      },
      {
        n: '03',
        name: 'Create',
        desc: 'Wireframed the stage-based navigation, course detail patterns and the decision-map lead magnet. Explored typographic systems that carry both editorial warmth and technical precision.',
      },
      {
        n: '04',
        name: 'Validate',
        desc: 'Prototype-tested the catalog with target users. Could they find the right stage for a real problem in under 30 seconds? Iterated on stage labeling and course cards until they could.',
      },
      {
        n: '05',
        name: 'Deliver',
        desc: 'Shipped the brand, marketing site and a component library covering course cards, stage navigation and curriculum templates, ready for the team to scale to new courses.',
      },
    ],
    outcomes: [
      { value: '30', label: 'Courses in a single coherent system' },
      { value: '4', label: 'Stages mirroring real work, plus a foundation layer' },
      { value: '195', label: 'Modules, text-first, practice-heavy' },
      { value: '655+', label: 'Situational knowledge-check questions' },
    ],
    shots: ['frameworkfirst-hero', 'frameworkfirst-1', 'frameworkfirst-2', 'frameworkfirst-3'],
    story: [
      {
        kind: 'context', n: '01', label: 'Project overview', title: 'Judgment first: when, before how',
        body: [
          'Framework First Academy teaches analysts and operators the judgment layer most courses skip: when to use each framework. Thirty courses across four stages, Diagnose, Automate, Manage, Deliver, taught text-first for working professionals.',
          'I designed the brand, the marketing site and the complete learning experience: brand system, information architecture, course UX and the component library behind it.',
        ],
      },
      {
        kind: 'context', n: '02', label: 'Business context', title: 'An academy built from eighteen years of practice',
        body: [
          'Framework First is my own venture, built from eighteen years of watching smart people reach for the wrong framework with total confidence, Scrum for a support queue, a neural net for a rule of thumb. The tool was never the issue; the timing was.',
          'The platform is a real learning product, not a brochure: 30 courses and 195 modules, 655+ situational knowledge-check questions, 25+ downloadable templates, capstone projects with auto-issued certificates, an interactive Decision Coach, and a free Confidence Meter that works as the lead magnet.',
        ],
      },
      { kind: 'statement', n: '03', label: 'The challenge', text: 'Online learning is a sea of interchangeable course grids. Framework First’s real differentiator, sequencing judgment rather than content alone, is abstract and hard to communicate in a hero section. The design had to make “a problem enters, delivered value exits” tangible: a system you can see, not a claim you have to believe.' },
      {
        kind: 'points', n: '04', label: 'User problems', title: 'Why course platforms all feel the same',
        intro: 'The existing experience was studied as a user would meet it: search, land, scroll, compare, leave.',
        items: [
          { title: 'Content is commoditized', desc: 'Every platform presents the same grid of courses with the same promises. Nothing in the experience explains why one is different from the next.' },
          { title: 'Judgment is invisible', desc: 'The academy’s actual value, knowing when to use each framework, lives in the founder’s head, not in the interface.' },
          { title: 'A system you can’t see is a claim', desc: 'Without a visible structure, “we teach judgment” reads as marketing. The experience itself had to carry the proof.' },
        ],
      },
      {
        kind: 'points', n: '05', label: 'Discovery & research', title: 'Find the gap before filling it',
        items: [
          { title: 'Competitive review', desc: 'Reviewed competing academies and course platforms. The gap was consistent across all of them: content everywhere, judgment nowhere.' },
          { title: 'Founder sessions', desc: 'Worked with the founding team to externalize the four-stage model they taught from: Diagnose, Automate, Manage, Deliver.' },
          { title: 'Framing validation', desc: 'Validated the four-stage framing with the founding team as the organizing idea before any design work began.' },
        ],
      },
      {
        kind: 'points', n: '06', label: 'Key insights', title: 'Two audiences, one system',
        dark: true,
        items: [
          { title: 'Content everywhere, judgment nowhere', desc: 'The market gap and the product’s strength are the same thing. The experience had to make judgment visible and navigable.' },
          { title: 'The learner journey mirrors real work', desc: 'From “a problem lands on your desk” to “delivered value”, the four stages are not a course taxonomy. They are the shape of the work itself.' },
          { title: 'Two entry points', desc: 'The student and the senior operator arrive with different questions. Each needed a different door into the same system.' },
        ],
      },
      {
        kind: 'points', n: '07', label: 'UX strategy', title: 'The system is the design',
        intro: 'Three commitments carried the experience from structure to screen.',
        items: [
          { title: 'The system is the design', desc: 'The four-stage model became the organizing principle of the entire IA: homepage, course catalog and curriculum pages all mirror Diagnose, Automate, Manage and Deliver.' },
          { title: 'Dual-audience UX', desc: 'Every stage speaks to students and senior operators simultaneously, pairing “learning your first framework” with “the skill senior job descriptions ask for first.”' },
          { title: 'Text-first, practice-heavy', desc: 'Built for working professionals: fifteen-minute lessons designed to be read, applied and finished between meetings, not hour-long videos watched in the background.' },
        ],
      },
      {
        kind: 'text', n: '08', label: 'Information architecture', title: 'The four stages became the site',
        body: [
          'The four-stage model became the organizing principle of the entire IA: homepage, course catalog and curriculum pages all mirror Diagnose, Automate, Manage and Deliver. Thirty courses found their place in a single coherent structure, so a visitor navigates by the problem they have, not by a catalog someone else organized.',
          'Under every framework sits a foundation layer, the biases, incentives and failure modes that determine whether a framework works at all. Anchoring in diagnosis, sunk-cost in cloud architecture, recency bias in prioritisation. One track, no frameworks: just the machinery that decides whether frameworks get used well.',
        ],
      },
      {
        kind: 'flow', n: '09', label: 'User flows', title: 'From problem on desk to delivered value',
        intro: 'The learner journey was mapped as one continuous thread, the same path the site’s “See it in action” walkthrough demonstrates with a real returns-spike scenario.',
        steps: [
          { title: 'A problem lands', desc: 'The entry point is a real situation, not a course catalog: returns spike 34% in six weeks, leadership wants it fixed by end of month.' },
          { title: 'Find the stage', desc: 'The decision map and stage pages route the problem to Diagnose, Automate, Manage or Deliver, by the shape of the problem, not by course titles.' },
          { title: 'Learn', desc: 'Fifteen-minute text lessons, short and dense enough to finish between meetings.' },
          { title: 'Apply', desc: 'Hands-on exercises apply the framework to a realistic scenario, right in the module where it was learned.' },
          { title: 'Check judgment', desc: 'Situational quizzes ask “which framework, for this mess, and why?” Wrong answers come with explanations, not just red marks.' },
          { title: 'Prove it', desc: 'Every course ends with a capstone against real constraints and no answer key. Certificates are auto-issued on completion, verifiable with a unique code.' },
        ],
      },
      {
        kind: 'text', n: '10', label: 'Wireframes & exploration', title: 'Structure before style',
        body: [
          'Stage-based navigation, course detail patterns and the decision-map lead magnet were wireframed and iterated at low fidelity. The goal was to prove the four-stage structure carried real browsing behavior before any visual design began.',
          'Content structures were explored to make the dual-audience model work on every page, pairing the student’s question with the operator’s block by block. Typographic systems were explored in parallel, looking for a voice that carries both editorial warmth and technical precision.',
        ],
      },
      {
        kind: 'text', n: '11', label: 'UI design & design system', title: 'A practitioner’s reference, not a marketplace',
        body: [
          'A blueprint-inspired visual language, precision grid, serif italics, engineered blue, positions the academy as a practitioner’s reference, not another course marketplace. The visual system does the positioning work: precise where the subject is precise, warm where the reader needs encouragement.',
          'Course cards, stage navigation and curriculum templates shipped as one component library, consistent from mobile to desktop and ready for the team to scale to new courses.',
        ],
      },
      { kind: 'image', n: '11', label: 'UI design & design system', shot: 3, alt: 'Framework First, the judgment-first positioning, made visual', caption: 'The positioning argument, made visual: “Why this is different” and “The missing layer is when”, the page itself demonstrates the judgment-first voice instead of claiming it.' },
      {
        kind: 'text', n: '12', label: 'Prototyping & interactions', title: 'Thirty seconds to the right stage',
        body: [
          'The catalog was prototype-tested with target users against one measure: could they find the right stage for a real problem in under thirty seconds?',
          'Stage labeling and course cards were iterated until they could. The test was the deliverable’s quality bar, not a formality.',
        ],
      },
      { kind: 'image', n: '13', label: 'Final solution', shot: 2, alt: 'Framework First, one problem carried through all four stages', caption: 'See it in action: one real problem, returns spiking 34%, carried through Diagnose, Automate, Manage and Deliver on a single thread, no handoffs. The system demonstrates itself.',
        notes: [
          { label: 'What I changed', text: 'Turned a loose curriculum into a visible four-stage system. Stage navigation, progress and templates share one structure on every page.' },
          { label: 'Why', text: 'Learners drop off when they can’t see where they are. Making the method itself the interface keeps orientation free, so attention stays on the content.' },
        ] },
      { kind: 'image', n: '13', label: 'Final solution', shot: 1, alt: 'Framework First, the four stages and the foundation layer', caption: 'The four stages, visible on every page, with the cognition foundation layer underneath: how you decide under bias and pressure.' },
      { kind: 'outcomes', n: '14', label: 'What shipped' },
      {
        kind: 'text', n: '15', label: 'Reflection', title: 'What this project confirmed',
        body: [
          'The four-stage model worked because it was real before it was visual. The design did not invent a story for the academy. It made a structure the founder already taught from visible in the interface. Systems that exist in the business first always survive contact with users better than systems invented for the website.',
          'The thirty-second test (find the right stage for a real problem, unaided) proved more useful than any review meeting. A single, concrete quality bar kept every later iteration honest.',
        ],
      },
      { kind: 'next', n: '', label: 'Next case study', title: '', body: '' },
    ],
    caseTheme: {
      masthead: 'light',
      plate: 'bg-[var(--pale)]',
      plateDark: false,
      measure: 'max-w-3xl',
      statementMeasure: 'max-w-4xl',
    },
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
