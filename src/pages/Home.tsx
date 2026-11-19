import Layout from '@/sections/Layout'
import Hero from '@/sections/home/Hero'
import Credibility from '@/sections/home/Credibility'
import SelectedWork from '@/sections/home/SelectedWork'
import TargetAudience from '@/sections/home/TargetAudience'
import Services from '@/sections/home/Services'
import HowIWork from '@/sections/home/HowIWork'
import WhatYouDontGet from '@/sections/home/WhatYouDontGet'
import Faq from '@/sections/home/Faq'
import PersonalAuthority from '@/sections/home/PersonalAuthority'
import FinalCta from '@/sections/home/FinalCta'

/**
 * Homepage conversion journey: hero, credibility facts, selected work,
 * who I work with, services summary, four-step process, objection-handling
 * FAQ, contact form.
 */
export default function Home() {
  return (
    <Layout>
      <Hero />
      <Credibility />
      <SelectedWork />
      <TargetAudience />
      <Services />
      <HowIWork />
      <WhatYouDontGet />
      <Faq />
      <PersonalAuthority />
      <FinalCta />
    </Layout>
  )
}
