import Layout from '@/sections/Layout'
import Hero from '@/sections/Hero'
import WhatWeDo from '@/sections/home/WhatWeDo'
import ApproachStrip from '@/sections/home/ApproachStrip'
import WhyUs from '@/sections/home/WhyUs'
import Problems from '@/sections/home/Problems'
import WorkIndex from '@/sections/home/WorkIndex'
import InsightsTeaser from '@/sections/home/InsightsTeaser'
import { GiantStatement, WorkImagery } from '@/sections/home/Rhythm'

/**
 * Zero-based homepage — a sales experience:
 * Hero (positioning + CTAs) → problems the studio solves → selected work
 * → work imagery → capabilities → point of view → process → trust/studio → thinking.
 */
export default function Home() {
  return (
    <Layout>
      <Hero />
      <Problems />
      <WorkIndex />
      <WorkImagery />
      <WhatWeDo />
      <GiantStatement />
      <ApproachStrip />
      <WhyUs />
      <InsightsTeaser />
    </Layout>
  )
}
