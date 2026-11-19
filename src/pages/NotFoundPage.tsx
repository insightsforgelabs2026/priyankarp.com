import { Link } from 'react-router'
import Layout from '@/sections/Layout'
import { Reveal } from '@/components/Reveal'

export default function NotFoundPage() {
  return (
    <Layout>
      <section className="px-5 py-24 md:px-10 md:py-32" aria-labelledby="nf-hero">
        <div className="mx-auto max-w-[1360px]">
          <Reveal>
            <p className="t-meta text-[var(--brand-text)]">Page not found</p>
          </Reveal>
          <Reveal delay={80}>
            <h1 id="nf-hero" className="t-page mt-5 max-w-xl text-[var(--ink)]">This page doesn’t exist.</h1>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-5 max-w-md text-base leading-relaxed text-[var(--text-secondary)]">
              The link may be old or mistyped. The work is a good place to start.
            </p>
          </Reveal>
          <Reveal delay={200}>
            <Link to="/work" className="btn mt-8">View Work</Link>
          </Reveal>
        </div>
      </section>
    </Layout>
  )
}
