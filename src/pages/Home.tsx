import Layout from '@/sections/Layout'
import Hero from '@/sections/home/Hero'
import FeaturedWork from '@/sections/home/FeaturedWork'
import Credibility from '@/sections/home/Credibility'
import Testimonial from '@/sections/home/Testimonial'
import Diagnostic from '@/sections/home/Diagnostic'
import Services from '@/sections/home/Services'
import Problems from '@/sections/home/Problems'
import HowIWork from '@/sections/home/HowIWork'
import About from '@/sections/home/About'
import Faq from '@/sections/home/Faq'
import FinalCta from '@/sections/home/FinalCta'

/**
 * Homepage — Hero → Selected work → Experience → 2-Week Diagnostic →
 * Services → Problems → Process → About → FAQ → Final CTA. Only genuine facts.
 */
export default function Home() {
  return (
    <Layout>
      <Hero />
      <FeaturedWork />
      <Credibility />
      <Testimonial />
      <Diagnostic />
      <Services />
      <Problems />
      <HowIWork />
      <About />
      <Faq />
      <FinalCta />
    </Layout>
  )
}
