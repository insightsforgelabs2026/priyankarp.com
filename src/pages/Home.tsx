import Layout from '@/sections/Layout'
import Hero from '@/sections/home/Hero'
import ServiceFlow from '@/sections/home/ServiceFlow'
import FeaturedWork from '@/sections/home/FeaturedWork'
import Services from '@/sections/home/Services'
import HowIWork from '@/sections/home/HowIWork'
import Testimonial from '@/sections/home/Testimonial'
import Faq from '@/sections/home/Faq'
import FinalCta from '@/sections/home/FinalCta'

/**
 * Homepage — conversion sequence: Hero (value prop) → connected services →
 * work → service detail → process → proof (testimonial) → FAQ → enquiry.
 */
export default function Home() {
  return (
    <Layout>
      <Hero />
      <ServiceFlow />
      <FeaturedWork />
      <Services />
      <HowIWork />
      <Testimonial />
      <Faq />
      <FinalCta />
    </Layout>
  )
}
