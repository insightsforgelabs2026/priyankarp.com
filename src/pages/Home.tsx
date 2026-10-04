import Layout from '@/sections/Layout'
import Hero from '@/sections/home/Hero'
import Problems from '@/sections/home/Problems'
import SelectedWork from '@/sections/home/SelectedWork'
import ProductAudit from '@/sections/home/ProductAudit'
import Services from '@/sections/home/Services'
import About from '@/sections/home/About'
import Credibility from '@/sections/home/Credibility'
import Approach from '@/sections/home/Approach'
import WaysToWork from '@/sections/home/WaysToWork'
import Faq from '@/sections/home/Faq'
import FinalCta from '@/sections/home/FinalCta'
import ToolsHighlight from '@/sections/home/ToolsHighlight'

/**
 * Homepage — Hero → Problem/Solution → Selected Work → Product Audit
 * → Services → Philosophy → Experience → Process → Engagement → FAQ → Final CTA.
 * Only genuine projects and facts — nothing invented.
 */
export default function Home() {
  return (
    <Layout>
      <Hero />
      <Problems />
      <SelectedWork />
      <ProductAudit />
      <ToolsHighlight />
      <Services />
      <About />
      <Credibility />
      <Approach />
      <WaysToWork />
      <Faq />
      <FinalCta />
    </Layout>
  )
}
