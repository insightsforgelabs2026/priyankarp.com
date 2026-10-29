import Layout from '@/sections/Layout'
import Hero from '@/sections/home/Hero'
import FeaturedWork from '@/sections/home/FeaturedWork'
import Problems from '@/sections/home/Problems'
import Offer from '@/sections/home/Offer'
import Services from '@/sections/home/Services'
import About from '@/sections/home/About'
import HowIWork from '@/sections/home/HowIWork'
import Testimonial from '@/sections/home/Testimonial'
import Faq from '@/sections/home/Faq'
import FinalCta from '@/sections/home/FinalCta'

/**
 * Homepage — conversion sequence:
 * 1. Hero (pain-led proposition) → 2. Buyer pains → 3. Real work (proof) →
 * 4. The offer (2-Week UX Diagnostic) → 5. Services → 6. Why solo →
 * 7. Process → 8. Testimonial → 9. FAQ → 10. Final CTA.
 */
export default function Home() {
  return (
    <Layout>
      <Hero />
      <Problems />
      <FeaturedWork />
      <Offer />
      <Services />
      <About />
      <HowIWork />
      <Testimonial />
      <Faq />
      <FinalCta />
    </Layout>
  )
}
