import Layout from '@/sections/Layout'
import Hero from '@/sections/home/Hero'
import FeaturedWork from '@/sections/home/FeaturedWork'
import Testimonial from '@/sections/home/Testimonial'
import Services from '@/sections/home/Services'
import HowIWork from '@/sections/home/HowIWork'
import Faq from '@/sections/home/Faq'
import FinalCta from '@/sections/home/FinalCta'

/**
 * Homepage — Hero → Selected work → Testimonial → Services → Approach →
 * FAQ → Final CTA. Concise structure; only genuine facts.
 */
export default function Home() {
  return (
    <Layout>
      <Hero />
      <FeaturedWork />
      <Testimonial />
      <Services />
      <HowIWork />
      <Faq />
      <FinalCta />
    </Layout>
  )
}
