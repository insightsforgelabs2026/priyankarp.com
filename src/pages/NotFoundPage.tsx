import { useEffect } from 'react'
import { Link } from 'react-router'
import { initLenis } from '@/lib/scroll'
import Layout from '@/sections/Layout'
import GradientPlanes from '@/sections/GradientPlanes'

export default function NotFoundPage() {
  useEffect(() => {
    initLenis()
  }, [])

  return (
    <Layout>
      <section className="relative overflow-hidden bg-[var(--lav)] px-5 py-28 text-[var(--ink)] md:px-10 md:py-40">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <GradientPlanes accent intensity={0.6} className="h-full w-full opacity-50 md:opacity-75" />
        </div>
        <div className="relative mx-auto max-w-6xl">
          <p className="eyebrow text-[var(--lav-dim)]">Error 404</p>
          <h1 className="mt-6 max-w-3xl text-5xl font-bold !leading-[1.06] tracking-[-0.02em] md:text-7xl">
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
