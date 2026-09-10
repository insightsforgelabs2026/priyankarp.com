import Layout from '@/sections/Layout'
import Hero from '@/sections/Hero'
import WhatWeDo from '@/sections/home/WhatWeDo'
import ApproachStrip from '@/sections/home/ApproachStrip'
import WhyUs from '@/sections/home/WhyUs'
import Problems from '@/sections/home/Problems'
import WorkIndex from '@/sections/home/WorkIndex'

/**
 * Homepage structure (final audit §05):
 * 01 Hero → 02 Selected Work → 03 Problems We Solve → 04 Services
 * → 05 Approach → 06 Why the Studio → 07 Final CTA (footer) → 08 Footer.
 * No duplicated POV, positioning statements, project-type strips,
 * work imagery repeats or homepage insights.
 */
export default function Home() {
  return (
    <Layout>
      <Hero />
      <WorkIndex />
      <Problems />
      <WhatWeDo />
      <ApproachStrip />
      <WhyUs />
    </Layout>
  )
}
