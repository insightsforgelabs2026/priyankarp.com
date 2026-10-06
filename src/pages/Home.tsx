import Layout from '@/sections/Layout'
import Hero from '@/sections/home/Hero'
import FeaturedWork from '@/sections/home/FeaturedWork'
import Services from '@/sections/home/Services'
import HowIWork from '@/sections/home/HowIWork'
import About from '@/sections/home/About'
import Faq from '@/sections/home/Faq'

/**
 * Homepage — Hero → Featured work → What I do → How I work → Why this
 * studio → FAQ. Only genuine projects and facts — nothing invented.
 */
export default function Home() {
  return (
    <Layout>
      <Hero />
      <FeaturedWork />
      <Services />
      <HowIWork />
      <About />
      <Faq />
    </Layout>
  )
}
