import Layout from '@/sections/Layout'
import Hero from '@/sections/home/Hero'
import SelectedWork from '@/sections/home/SelectedWork'
import Services from '@/sections/home/Services'
import HowIWork from '@/sections/home/HowIWork'
import FinalCta from '@/sections/home/FinalCta'

/** Homepage: hero, two case study cards, services summary,
 *  short four-step process, contact form. Nothing else. */
export default function Home() {
  return (
    <Layout>
      <Hero />
      <SelectedWork />
      <Services />
      <HowIWork />
      <FinalCta />
    </Layout>
  )
}
