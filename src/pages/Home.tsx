import Layout from '@/sections/Layout'
import Hero from '@/sections/home/Hero'
import Credibility from '@/sections/home/Credibility'
import Problems from '@/sections/home/Problems'
import Expertise from '@/sections/home/Expertise'
import Services from '@/sections/home/Services'
import Industries from '@/sections/home/Industries'
import About from '@/sections/home/About'
import Approach from '@/sections/home/Approach'
import WaysToWork from '@/sections/home/WaysToWork'
import Faq from '@/sections/home/Faq'
import FinalCta from '@/sections/home/FinalCta'

/**
 * Homepage — Hero → Experience → Problems/Solutions → Expertise
 * → Services → Industries → About → Approach → Ways to Work → FAQ → CTA.
 * No projects on Home (the Work page carries the proof).
 * No testimonials/awards/books/blog — never invented.
 */
export default function Home() {
  return (
    <Layout>
      <Hero />
      <Credibility />
      <Problems />
      <Expertise />
      <Services />
      <Industries />
      <About />
      <Approach />
      <WaysToWork />
      <Faq />
      <FinalCta />
    </Layout>
  )
}
