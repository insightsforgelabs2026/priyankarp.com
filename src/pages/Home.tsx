import Layout from '@/sections/Layout'
import Hero from '@/sections/Hero'
import Pov from '@/sections/home/Pov'
import WhatWeDo from '@/sections/home/WhatWeDo'
import ApproachStrip from '@/sections/home/ApproachStrip'
import StudioTeaser from '@/sections/home/StudioTeaser'

/**
 * Homepage — brief's section order:
 * 01 HERO (positioning + selected-work index + credibility stats)
 * 02 POINT OF VIEW (dark editorial anchor)
 * 03 SERVICES
 * 04 APPROACH
 * 05 ABOUT
 * 06 FINAL CTA (footer)
 */
export default function Home() {
  return (
    <Layout>
      <Hero />
      <Pov />
      <WhatWeDo />
      <ApproachStrip />
      <StudioTeaser />
    </Layout>
  )
}
