/** The eight genuine industries, with their system-mark keys. */
export const industries = [
  { name: 'Industrial', mark: 'grid' },
  { name: 'Healthcare', mark: 'pulse' },
  { name: 'E-commerce', mark: 'cart' },
  { name: 'SaaS', mark: 'nodes' },
  { name: 'Gaming', mark: 'pad' },
  { name: 'Digital Marketing', mark: 'funnel' },
  { name: 'Automotive', mark: 'dash' },
  { name: 'Enterprise', mark: 'org' },
] as const

export type Industry = (typeof industries)[number]
