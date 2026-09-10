import Layout from '@/sections/Layout'
import Hero from '@/sections/Hero'
import WhatWeDo from '@/sections/home/WhatWeDo'
import ApproachStrip from '@/sections/home/ApproachStrip'
import WhyUs from '@/sections/home/WhyUs'
import InsightsTeaser from '@/sections/home/InsightsTeaser'
import Pov from '@/sections/home/Pov'
import WorkIndex from '@/sections/home/WorkIndex'
import { GiantStatement, ProjectTypes, WorkImagery } from '@/sections/home/Rhythm'

/**
 * Homepage rhythm (brief §53):
 * Hero (with signature Complexity → Clarity visual)
 * → cobalt problem statement → selected work index
 * → editorial services composition → approach → why the studio → insights.
 */
export default function Home() {
  return (
    <Layout>
      <Hero />
      <Pov />
      <WorkIndex />
      <WhatWeDo />
      <GiantStatement />
      <ApproachStrip />
      <WhyUs />
      <ProjectTypes />
      <WorkImagery />
      <InsightsTeaser />
    </Layout>
  )
}
