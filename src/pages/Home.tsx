import Layout from '@/sections/Layout'
import Hero from '@/sections/Hero'
import WhatWeDo from '@/sections/home/WhatWeDo'
import ApproachStrip from '@/sections/home/ApproachStrip'
import WhyUs from '@/sections/home/WhyUs'
import Problems from '@/sections/home/Problems'
import BottomCta from '@/sections/BottomCta'

/**
 * Homepage structure (final audit §05):
 * 01 Hero → 02 Problems We Solve → 03 Services
 * → 04 Approach → 05 Why the Studio → 06 Footer.
 * No duplicated POV, positioning statements, project-type strips,
 * work imagery repeats or homepage insights.
 */
export default function Home() {
  return (
    <Layout>
      <Hero />
      <Problems />
      <WhatWeDo />
      <ApproachStrip />
      <WhyUs />
      <BottomCta />
    </Layout>
  )
}
