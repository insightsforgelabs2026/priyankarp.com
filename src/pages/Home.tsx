import Layout from '@/sections/Layout'
import Hero from '@/sections/home/Hero'
import FeaturedWork from '@/sections/home/FeaturedWork'
import Services from '@/sections/home/Services'
import Problems from '@/sections/home/Problems'
import HowIWork from '@/sections/home/HowIWork'
import About from '@/sections/home/About'
import Faq from '@/sections/home/Faq'
import FinalCta from '@/sections/home/FinalCta'

/**
 * Homepage — Hero → Selected work → Services → Problems → Process →
 * About → FAQ → Final CTA. Only genuine projects and facts.
 */
export default function Home() {
  return (
    <Layout>
      <Hero />
      <FeaturedWork />
      <Services />
      <Problems />
      <HowIWork />
      <About />
      <Faq />
      <FinalCta />
    </Layout>
  )
}
