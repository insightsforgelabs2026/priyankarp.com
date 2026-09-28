import { Link } from 'react-router'
import Layout from '@/sections/Layout'

export default function NotFoundPage() {
  return (
    <Layout>
      <section className="px-5 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-[1440px]">
          <p className="t-meta text-[var(--brand)]"><span>404</span></p>
          <h1 className="t-page mt-4 max-w-xl text-[var(--ink)]">This page doesn’t exist.</h1>
          <p className="mt-4 max-w-md text-base text-[var(--text-secondary)]">
            The link may be old or mistyped. The work is a good place to start.
          </p>
          <Link to="/work" className="btn mt-8">View Work</Link>
          <h2 className="t-meta mt-12 text-[var(--text-muted)]">Where to go from here</h2>
          <h3 className="sr-only">Popular pages</h3>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm font-bold">
            <li><Link to="/work" className="u-link text-[var(--ink)]">Work</Link></li>
            <li><Link to="/services" className="u-link text-[var(--ink)]">Services</Link></li>
            <li><Link to="/about" className="u-link text-[var(--ink)]">About</Link></li>
            <li><Link to="/contact" className="u-link text-[var(--ink)]">Contact</Link></li>
          </ul>
        </div>
      </section>
    </Layout>
  )
}
