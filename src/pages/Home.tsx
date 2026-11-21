import Layout from '@/sections/Layout'
import Hero from '@/sections/home/Hero'
import ProblemsSolved from '@/sections/home/ProblemsSolved'
import AiUxEra from '@/sections/home/AiUxEra'
import Services from '@/sections/home/Services'
import HowIWork from '@/sections/home/HowIWork'
import AboutPreview from '@/sections/home/AboutPreview'
import FinalCta from '@/sections/home/FinalCta'

/**
 * Homepage journey: dark hero, problems solved, AI UX perspective,
 * services index, process, short about preview, enquiry form.
 * The FAQ now lives on the Contact page; full work lives on /work.
 */
export default function Home() {
  return (
    <Layout>
      <Hero />
      <ProblemsSolved />
      <AiUxEra />
      <Services />
      <HowIWork />
      <AboutPreview />
      <FinalCta />
    </Layout>
  )
}
