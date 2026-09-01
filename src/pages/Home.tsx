import Layout from '@/sections/Layout'
import Hero from '@/sections/Hero'
import WorkTeaser from '@/sections/WorkTeaser'
import Why from '@/sections/Why'
import CoreServices from '@/sections/CoreServices'
import CapabilitiesGrid from '@/sections/CapabilitiesGrid'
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
      {/* Capabilities — modular grid (non-linear exploration) */}
      <CapabilitiesGrid />
      {/* Core services — UX-led */}
      <CoreServices preview />
      {/* UX for AI — dark product section */}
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
