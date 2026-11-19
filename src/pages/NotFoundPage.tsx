import { Link } from 'react-router'
import Layout from '@/sections/Layout'
import MeshBackground from '@/components/MeshBackground'

export default function NotFoundPage() {
  return (
    <Layout>
      <section className="relative px-5 py-24 text-[var(--on-dark)] md:px-10 md:py-32">
        <MeshBackground />
        <div className="relative mx-auto max-w-[1360px]">
          <h1 className="t-page mt-4 max-w-xl">This page doesn’t exist.</h1>
          <p className="mt-4 max-w-md text-base text-[var(--on-dark-dim)]">
            The link may be old or mistyped. The work is a good place to start.
          </p>
          <Link to="/work" className="btn mt-8">View Work</Link>
        </div>
      </section>
    </Layout>
  )
}
