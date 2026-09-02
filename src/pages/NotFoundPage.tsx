import { useEffect } from 'react'
import { Link } from 'react-router'
import { initLenis } from '@/lib/scroll'
import Layout from '@/sections/Layout'

export default function NotFoundPage() {
  useEffect(() => {
    initLenis()
  }, [])

  return (
    <Layout>
      <section className="bg-[var(--lav)] px-5 py-28 text-[var(--ink)] md:px-12 md:py-40">
        <div className="mx-auto max-w-[1400px]">
          <p className="rail-label text-[var(--lav-dim)]">Error 404</p>
          <h1 className="display-page mt-10 max-w-3xl">
            This page <span className="accent-text">doesn't exist.</span>
          </h1>
          <p className="mt-7 max-w-xl text-base font-normal !leading-relaxed text-[var(--lav-dim)] md:text-lg">
            The link may be old, or the address may be mistyped. Everything
            that matters is one click away.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <Link to="/" className="btn-pill justify-center">
              Back Home <span aria-hidden>→</span>
            </Link>
            <Link to="/work" className="btn-ghost justify-center">
              View Work
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  )
}
