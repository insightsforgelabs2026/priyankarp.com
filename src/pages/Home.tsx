import Layout from '@/sections/Layout'
import Hero from '@/sections/home/Hero'
import Services from '@/sections/home/Services'
import HowIWork from '@/sections/home/HowIWork'
import FinalCta from '@/sections/home/FinalCta'

/** Homepage: hero, services summary, short four-step process, contact form. */
export default function Home() {
  return (
    <Layout>
      <Hero />
      <Services />
      <HowIWork />
      <FinalCta />
    </Layout>
  )
}
