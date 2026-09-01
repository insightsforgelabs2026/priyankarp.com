import Layout from '@/sections/Layout'
import Hero from '@/sections/Hero'
import Pov from '@/sections/home/Pov'
import Problems from '@/sections/home/Problems'
import SelectedWork from '@/sections/home/SelectedWork'
import WhatWeDo from '@/sections/home/WhatWeDo'
import ApproachStrip from '@/sections/home/ApproachStrip'
import WhyUs from '@/sections/home/WhyUs'
import WhoWeHelp from '@/sections/home/WhoWeHelp'
import Proof from '@/sections/home/Proof'
import StudioTeaser from '@/sections/home/StudioTeaser'
import InsightsTeaser from '@/sections/home/InsightsTeaser'

/**
 * Homepage — the commercial story:
 * CLIENT PROBLEM → OUR EXPERTISE → PROOF → HOW WE WORK → WHY US → START A PROJECT
 */
export default function Home() {
  return (
    <Layout>
      {/* 01 — Hero: what we solve */}
      <Hero />
      {/* 02 — Point of view: we start with the problem */}
      <Pov />
      {/* 03 — Problems we solve */}
      <Problems />
      {/* 04 — Selected work */}
      <SelectedWork />
      {/* 05 — What we do */}
      <WhatWeDo />
      {/* 06 — Approach: from uncertainty to clarity */}
      <ApproachStrip />
      {/* 07 — Why us */}
      <WhyUs />
      {/* 08 — Who we help */}
      <WhoWeHelp />
      {/* 09 — Proof: evidence, not adjectives */}
      <Proof />
      {/* 10 — Studio */}
      <StudioTeaser />
      {/* 11 — Insights */}
      <InsightsTeaser />
      {/* 12 — Final CTA lives in the footer: "Have a difficult product problem?" */}
    </Layout>
  )
}
