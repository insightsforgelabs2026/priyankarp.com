import Layout from '@/sections/Layout'
import Hero from '@/sections/Hero'
import Pov from '@/sections/home/Pov'
import WhatWeDo from '@/sections/home/WhatWeDo'
import WhyUs from '@/sections/home/WhyUs'
import ApproachStrip from '@/sections/home/ApproachStrip'
import WhoWeHelp from '@/sections/home/WhoWeHelp'
import InsightsTeaser from '@/sections/home/InsightsTeaser'
import StudioTeaser from '@/sections/home/StudioTeaser'

/**
 * Homepage — brief's information architecture:
 * 01 Header (Layout)
 * 02 Hero
 * 03 Positioning statement
 * 04 Selected work (inside Hero as the work index)
 * 05 Services
 * 06 Why the studio
 * 07 Approach
 * 08 Client types / industries
 * 09 Capabilities (folded into Services rows — each category lists its scope)
 * 10 Insights
 * 11 Studio
 * 12 Contact CTA + 13 Footer (Layout)
 */
export default function Home() {
  return (
    <Layout>
      <Hero />
      <Pov />
      <WhatWeDo />
      <WhyUs />
      <ApproachStrip />
      <WhoWeHelp />
      <InsightsTeaser />
      <StudioTeaser />
    </Layout>
  )
}
