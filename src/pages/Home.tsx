import Layout from '@/sections/Layout'
import Hero from '@/sections/home/Hero'
import FeaturedWork from '@/sections/home/FeaturedWork'
import Problems from '@/sections/home/Problems'
import Services from '@/sections/home/Services'
import About from '@/sections/home/About'
import HowIWork from '@/sections/home/HowIWork'
import Testimonial from '@/sections/home/Testimonial'
import Faq from '@/sections/home/Faq'
import FinalCta from '@/sections/home/FinalCta'

/**
 * Homepage — conversion sequence per B2B strategy brief:
 * 1. Hero (value proposition) → 2. Selected projects → 3. Problems solved →
 * 4. Service categories → 5. Why work directly with the studio →
 * 6. Engagement process → 7. Client testimonial → 8. FAQ → 9. Enquiry CTA.
 */
export default function Home() {
  return (
    <Layout>
      <Hero />
      <FeaturedWork />
      <Problems />
      <Services />
      <About />
      <HowIWork />
      <Testimonial />
      <Faq />
      <FinalCta />
    </Layout>
  )
}
