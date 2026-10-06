import Layout from '@/sections/Layout'
import Hero from '@/sections/home/Hero'
import Services from '@/sections/home/Services'
import HowIWork from '@/sections/home/HowIWork'
import About from '@/sections/home/About'
import Faq from '@/sections/home/Faq'
import ClosingCta from '@/sections/home/ClosingCta'

/**
 * Homepage — Hero → What I do → How I work → Why this studio → FAQ →
 * Closing CTA. Only genuine projects and facts — nothing invented.
 */
export default function Home() {
  return (
    <Layout>
      <Hero />
      <Services />
      <HowIWork />
      <About />
      <Faq />
      <ClosingCta />
    </Layout>
  )
}
