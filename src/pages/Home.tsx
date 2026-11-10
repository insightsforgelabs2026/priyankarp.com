import Layout from '@/sections/Layout'
import Hero from '@/sections/home/Hero'
import SelectedWork from '@/sections/home/SelectedWork'
import MidCta from '@/sections/home/MidCta'
import Services from '@/sections/home/Services'
import About from '@/sections/home/About'
import HowIWork from '@/sections/home/HowIWork'
import WaysToStart from '@/sections/home/WaysToStart'
import Faq from '@/sections/home/Faq'
import FinalCta from '@/sections/home/FinalCta'

/**
 * Homepage — visual brief structure:
 * 1. Hero (proposition + project CTA) → 2. Selected work → mid-page CTA →
 * 3. Services (all five, equal weight) → 4. Founder intro →
 * 5. How I work → mid-page CTA → 6. Ways to start → 7. FAQ → 8. Final CTA.
 */
export default function Home() {
  return (
    <Layout>
      <Hero />
      <SelectedWork />
      <MidCta
        heading="Have a product that’s harder to use than it should be?"
        sub="Tell me what’s not working — you’ll hear back personally, usually within one working day."
      />
      <Services />
      <About />
      <HowIWork />
      <MidCta
        heading="Ready to fix your product's experience?"
        sub="Every engagement starts with a written scope — deliverables, timeline and what you'll have in hand at the end."
      />
      <WaysToStart />
      <Faq />
      <FinalCta />
    </Layout>
  )
}
