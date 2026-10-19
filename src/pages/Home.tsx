import Layout from '@/sections/Layout'
import Hero from '@/sections/home/Hero'
import FeaturedWork from '@/sections/home/FeaturedWork'
import Services from '@/sections/home/Services'
import HowIWork from '@/sections/home/HowIWork'
import Faq from '@/sections/home/Faq'
import { ProofStrip, ThreePoints, LowRisk, PricingLine, FinalCta } from '@/sections/home/Conversion'

/**
 * Homepage — Hero → Proof → Three points → Results → Low-risk →
 * What I do → How I work → Pricing → FAQ → Final CTA.
 * Only genuine projects and facts — nothing invented.
 */
export default function Home() {
  return (
    <Layout>
      <Hero />
      <ProofStrip />
      <ThreePoints />
      <FeaturedWork />
      <LowRisk />
      <Services />
      <HowIWork />
      <PricingLine />
      <Faq />
      <FinalCta />
    </Layout>
  )
}
