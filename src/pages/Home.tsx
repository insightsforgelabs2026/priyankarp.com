import Layout from '@/sections/Layout'
import Hero from '@/sections/home/Hero'
import SelectedWork from '@/sections/home/SelectedWork'
import Services from '@/sections/home/Services'
import HowIWork from '@/sections/home/HowIWork'
import About from '@/sections/home/About'
import Faq from '@/sections/home/Faq'
import ClosingCta from '@/sections/home/ClosingCta'

/**
 * Homepage — Hero → Selected Work → What I do → How I work → Why this studio
 * → FAQ → Closing CTA. Product visuals carry the proof; two enquiry doors.
 * Only genuine projects and facts — nothing invented.
 */
export default function Home() {
  return (
    <Layout>
      <Hero />
      <SelectedWork />
      <Services />
      <HowIWork />
      <About />
      <Faq />
      <ClosingCta />
    </Layout>
  )
}
