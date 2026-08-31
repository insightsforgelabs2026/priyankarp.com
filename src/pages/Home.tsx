import Layout from '@/sections/Layout'
import Hero from '@/sections/Hero'
import WorkTeaser from '@/sections/WorkTeaser'
import Why from '@/sections/Why'
import Services from '@/sections/Services'
import Differentiator from '@/sections/Differentiator'
import Process from '@/sections/Process'
import ClientFit from '@/sections/ClientFit'

export default function Home() {
  return (
    <Layout>
      {/* Positioning */}
      <Hero />
      {/* Proof — real work comes early */}
      <WorkTeaser />
      {/* Why Priyankar */}
      <Why />
      {/* Capabilities */}
      <Services preview />
      {/* Design + Implementation */}
      <Differentiator />
      {/* Process */}
      <Process />
      {/* Client Fit */}
      <ClientFit />
    </Layout>
  )
}
