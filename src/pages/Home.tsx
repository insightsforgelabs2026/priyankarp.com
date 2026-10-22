import Layout from '@/sections/Layout'
import Hero from '@/sections/home/Hero'
import Intro from '@/sections/home/Intro'
import FeaturedWork from '@/sections/home/FeaturedWork'
import Services from '@/sections/home/Services'
import HowIWork from '@/sections/home/HowIWork'
import About from '@/sections/home/About'
import Faq from '@/sections/home/Faq'
import FinalCta from '@/sections/home/FinalCta'

/**
 * Homepage — Hero → Intro → Services → Work → How I work → Why this
 * studio → FAQ → Closing CTA. Only genuine projects and facts.
 */
export default function Home() {
  return (
    <Layout>
      <Hero />
      <Intro />
      <Services />
      <FeaturedWork />
      <HowIWork />
      <About />
      <Faq />
      <FinalCta />
    </Layout>
  )
}
