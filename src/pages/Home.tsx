import Layout from '@/sections/Layout'
import Hero from '@/sections/home/Hero'
import Services from '@/sections/home/Services'
import HowIWork from '@/sections/home/HowIWork'
import About from '@/sections/home/About'
import Faq from '@/sections/home/Faq'

/**
 * Homepage — Hero → What I do → How I work → Why this studio → FAQ.
 * Only genuine projects and facts — nothing invented.
 */
export default function Home() {
  return (
    <Layout>
      <Hero />
      <Services />
      <HowIWork />
      <About />
      <Faq />
    </Layout>
  )
}
