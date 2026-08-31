import { useEffect } from 'react'
import { Link } from 'react-router'
import { initLenis } from '@/lib/scroll'
import Layout from '@/sections/Layout'
import PageHero from '@/sections/PageHero'
import CoreServices from '@/sections/CoreServices'
import UxAi from '@/sections/UxAi'
import Industries from '@/sections/Industries'
import Engagement from '@/sections/Engagement'

export default function ServicesPage() {
  useEffect(() => {
    initLenis()
  }, [])

  return (
    <Layout>
      <PageHero
        eyebrow="Services"
        title={
          <>
            UX design first.{' '}
            <span className="accent-text">Everything else follows.</span>
          </>
        }
        lede="User experience is the core discipline — research, structure and flows — delivered through UI design, websites, digital products, design systems and design engineering. Every engagement is personal, from first workshop to shipped product."
      >
        <div className="mt-10">
              <Link to="/contact" className="btn-pill">
                Start a Project <span aria-hidden>→</span>
              </Link>
        </div>
      </PageHero>
      <CoreServices />
      <UxAi />
      <Industries />
      <Engagement />
    </Layout>
  )
}
