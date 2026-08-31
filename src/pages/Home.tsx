import Layout from '@/sections/Layout'
import Hero from '@/sections/Hero'
import Differentiator from '@/sections/Differentiator'
import Services from '@/sections/Services'
import WorkTeaser from '@/sections/WorkTeaser'
import Why from '@/sections/Why'
import Process from '@/sections/Process'
import ClientFit from '@/sections/ClientFit'

export default function Home() {
  return (
    <Layout>
      <Hero />
      <Differentiator />
      <Services preview />
      <WorkTeaser />
      <Why />
      <Process />
      <ClientFit />
    </Layout>
  )
}
