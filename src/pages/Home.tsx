import Layout from '@/sections/Layout'
import Hero from '@/sections/home/Hero'
import Credibility from '@/sections/home/Credibility'
import Problems from '@/sections/home/Problems'
import SelectedWork from '@/sections/home/SelectedWork'
import Services from '@/sections/home/Services'
import WhyPriyankar from '@/sections/home/WhyPriyankar'
import Approach from '@/sections/home/Approach'
import Testimonials from '@/sections/home/Testimonials'
import Industries from '@/sections/home/Industries'
import WaysToWork from '@/sections/home/WaysToWork'
import Faq from '@/sections/home/Faq'
import FinalCta from '@/sections/home/FinalCta'

/**
 * Homepage — Hero → Credibility → Problems → Work → Services
 * → Why Priyankar P → Approach → Testimonials (renders only when
 * genuine quotes exist) → Industries → Ways to Work → FAQ → CTA.
 */
export default function Home() {
  return (
    <Layout>
      <Hero />
      <Credibility />
      <Problems />
      <SelectedWork />
      <Services />
      <WhyPriyankar />
      <Approach />
      <Testimonials />
      <Industries />
      <WaysToWork />
      <Faq />
      <FinalCta />
    </Layout>
  )
}
