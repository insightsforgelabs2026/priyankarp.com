import { Link } from 'react-router'
import Layout from '@/sections/Layout'
import MeshBackground from '@/components/MeshBackground'
import BannerAccent from '@/components/BannerAccent'

export default function NotFoundPage() {
  return (
    <Layout>
      <section className="relative px-5 py-24 text-[var(--on-dark)] md:px-10 md:py-32">
        <MeshBackground />
        <BannerAccent variant="plain" />
        <div className="relative mx-auto max-w-[1440px]">
          <p className="t-meta text-[var(--brand-on-dark)]"><span>404</span></p>
          <h1 className="t-page mt-4 max-w-xl">This page doesn’t exist.</h1>
          <p className="mt-4 max-w-md text-base text-[var(--on-dark-dim)]">
            The link may be old or mistyped. The work is a good place to start.
          </p>
          <Link to="/work" className="btn mt-8">View Work</Link>
          <h2 className="t-meta mt-12 text-[var(--on-dark-dim)]">Where to go from here</h2>
          <h3 className="sr-only">Popular pages</h3>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
            <li><Link to="/work" className="u-link text-[var(--on-dark)]">Work</Link></li>
            <li><Link to="/services" className="u-link text-[var(--on-dark)]">Services</Link></li>
            <li><Link to="/about" className="u-link text-[var(--on-dark)]">About</Link></li>
            <li><Link to="/contact" className="u-link text-[var(--on-dark)]">Contact</Link></li>
          </ul>
        </div>
      </section>
    </Layout>
  )
}
