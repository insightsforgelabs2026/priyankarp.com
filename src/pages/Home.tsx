import Layout from '@/sections/Layout'
import Hero from '@/sections/Hero'
import WhatWeDo from '@/sections/home/WhatWeDo'
import ApproachStrip from '@/sections/home/ApproachStrip'
import WhyUs from '@/sections/home/WhyUs'
import StudioTeaser from '@/sections/home/StudioTeaser'
import InsightsTeaser from '@/sections/home/InsightsTeaser'
import Pov from '@/sections/home/Pov'

/**
 * Homepage — brief's information architecture:
 * Hero (with selected work index) → Positioning → Capabilities → Approach
 * → Studio model → Founder → Insights → Project CTA (footer) 
 */
export default function Home() {
  return (
    <Layout>
      <Hero />
      <Pov />
      <WhatWeDo />
      <ApproachStrip />
      <WhyUs />
      <StudioTeaser />
      <InsightsTeaser />
    </Layout>
  )
}
