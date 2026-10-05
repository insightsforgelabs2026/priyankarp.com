import Layout from '@/sections/Layout'
import Hero from '@/sections/home/Hero'
import SelectedWork from '@/sections/home/SelectedWork'
import Problems from '@/sections/home/Problems'
import ProductAudit from '@/sections/home/ProductAudit'
import Services from '@/sections/home/Services'
import About from '@/sections/home/About'
import Approach from '@/sections/home/Approach'
import Faq from '@/sections/home/Faq'

/**
 * Homepage — Hero → Selected Work → Problems → Product Audit → Services
 * → What sets the studio apart → Process → FAQ. One promotional CTA, in the hero.
 * Only genuine projects and facts — nothing invented.
 */
export default function Home() {
  return (
    <Layout>
      <Hero />
      <SelectedWork />
      <Problems />
      <ProductAudit />
      <Services />
      <About />
      <Approach />
      <Faq />
    </Layout>
  )
}
