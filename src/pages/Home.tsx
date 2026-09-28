import Layout from '@/sections/Layout'
import Hero from '@/sections/home/Hero'
import Credibility from '@/sections/home/Credibility'
import Problems from '@/sections/home/Problems'
import SelectedWork from '@/sections/home/SelectedWork'
import Services from '@/sections/home/Services'
import Approach from '@/sections/home/Approach'
import About from '@/sections/home/About'
import Faq from '@/sections/home/Faq'
import FinalCta from '@/sections/home/FinalCta'

/**
 * Homepage — 01 Hero → 02 Credibility → 03 Problems → 04 Selected Work
 * → 05 Services → 06 Approach → 07 About → 08 FAQ → 09 Final CTA.
 */
export default function Home() {
  return (
    <Layout>
      <Hero />
      <Credibility />
      <Problems />
      <SelectedWork />
      <Services />
      <Approach />
      <About />
      <Faq />
      <FinalCta />
    </Layout>
  )
}
