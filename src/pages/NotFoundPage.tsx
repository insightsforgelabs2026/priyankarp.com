import { Link } from 'react-router'
import Layout from '@/sections/Layout'

export default function NotFoundPage() {
  return (
    <Layout>
      <section className="px-5 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-[1440px]">
          <p className="t-meta text-[var(--brand)]">404</p>
          <h1 className="t-page mt-4 max-w-xl text-[var(--ink)]">This page doesn’t exist.</h1>
          <p className="mt-4 max-w-md text-base text-[var(--text-secondary)]">
            The link may be old or mistyped. The work is a good place to start.
          </p>
          <Link to="/work" className="btn mt-8">View Work</Link>
        </div>
      </section>
    </Layout>
  )
}
