import Layout from '@/sections/Layout'
import Hero from '@/sections/home/Hero'
import Services from '@/sections/home/Services'
import About from '@/sections/home/About'
import HowIWork from '@/sections/home/HowIWork'
import WaysToStart from '@/sections/home/WaysToStart'
import Faq from '@/sections/home/Faq'
import FinalCta from '@/sections/home/FinalCta'

/**
 * Homepage — master brief §7 structure:
 * 1. Hero (proposition + project CTA) → 2. Services →
 * 3. Why work directly with Priyankar → 4. Process (4 stages) →
 * 5. FAQ → 6. Final CTA.
 * Real client work lives on /work; the diagnostic on /services/ux-diagnostic.
 */
export default function Home() {
  return (
    <Layout>
      <Hero />
      <Services />
      <About />
      <HowIWork />
      <WaysToStart />
      <Faq />
      <FinalCta />
    </Layout>
  )
}
