import Layout from '@/sections/Layout'
import Hero from '@/sections/home/Hero'
import SelectedWork from '@/sections/home/SelectedWork'
import ProblemsSolved from '@/sections/home/ProblemsSolved'
import AiUxEra from '@/sections/home/AiUxEra'
import Services from '@/sections/home/Services'
import HowIWork from '@/sections/home/HowIWork'
import AboutPreview from '@/sections/home/AboutPreview'
import FinalCta from '@/sections/home/FinalCta'

/**
 * Homepage journey: dark hero with real product shot, selected work,
 * problems solved, services index, process, short about preview,
 * enquiry form. The FAQ now lives on the Contact page.
 */
export default function Home() {
  return (
    <Layout>
      <Hero />
      <SelectedWork />
      <ProblemsSolved />
      <AiUxEra />
      <Services />
      <HowIWork />
      <AboutPreview />
      <FinalCta />
    </Layout>
  )
}
