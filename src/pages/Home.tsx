import Layout from '@/sections/Layout'
import Hero from '@/sections/Hero'
import WorkTeaser from '@/sections/WorkTeaser'
import Why from '@/sections/Why'
import CoreServices from '@/sections/CoreServices'
import UxAi from '@/sections/UxAi'
import Differentiator from '@/sections/Differentiator'
import Process from '@/sections/Process'
import ClientFit from '@/sections/ClientFit'
import FaqTeaser from '@/sections/FaqTeaser'

export default function Home() {
  return (
    <Layout>
      {/* Positioning */}
      <Hero />
      {/* Proof — real work comes early */}
      <WorkTeaser />
      {/* Why Priyankar */}
      <Why />
      {/* Core services — UX-led */}
      <CoreServices preview />
      {/* UX for AI */}
      <UxAi />
      {/* Design + Implementation */}
      <Differentiator />
      {/* Process */}
      <Process />
      {/* Client Fit */}
      <ClientFit />
      {/* FAQ */}
      <FaqTeaser />
    </Layout>
  )
}
