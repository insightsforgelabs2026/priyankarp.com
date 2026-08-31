import { useEffect } from 'react'
import { Link, useParams, Navigate } from 'react-router'
import { initLenis } from '@/lib/scroll'
import Cursor from '@/sections/Cursor'
import Layout from '@/sections/Layout'
import { Fade } from '@/components/anim'
import { getProject, projects } from '@/data/projects'
import { mailto } from '@/lib/site'

export default function CaseStudy() {
  const { slug } = useParams()
  const project = slug ? getProject(slug) : undefined

  useEffect(() => {
    initLenis()
  }, [])

  if (!project) return <Navigate to="/work" replace />

  const next = projects.find((p) => p.slug !== project.slug)!

  return (
    <>
      <Cursor />
      <Layout>
        {/* ── Hero: client-branded dark header ─────────────────── */}
        <section className={`${project.theme.card} relative overflow-hidden px-5 pb-16 pt-20 md:px-10 md:pb-24 md:pt-28`}>
          <div className="mx-auto max-w-6xl">
            <Fade>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <Link
                  to="/work"
                  data-cursor="Back"
                  className={`font-mono2 text-[11px] uppercase tracking-[0.12em] ${project.theme.sub} transition-opacity hover:opacity-70`}
                >
                  ← All work
                </Link>
                <span className={`font-mono2 text-[11px] uppercase tracking-[0.12em] ${project.theme.accent}`}>
                  {project.category}
                </span>
              </div>
              <h1 className={`mt-10 max-w-4xl text-5xl font-extralight leading-[1.05] tracking-[-0.015em] md:text-8xl ${project.theme.ink}`}>
                {project.name}
              </h1>
              <p className={`mt-6 max-w-2xl text-xl font-light leading-relaxed md:text-2xl ${project.theme.sub}`}>
                {project.tagline}
              </p>
              <div className="mt-10 flex flex-wrap gap-2">
                {project.scope.map((s) => (
                  <span
                    key={s}
                    className={`rounded-full border px-4 py-1.5 font-mono2 text-[10px] uppercase tracking-[0.1em] ${project.theme.chip}`}
                  >
                    {s}
                  </span>
                ))}
              </div>
            </Fade>
          </div>
        </section>

        {/* hero screenshot */}
        <section className={`${project.theme.card} px-5 pb-20 md:px-10 md:pb-28`}>
          <Fade className="mx-auto max-w-6xl">
            <img
              src={`/work/${project.shots[0]}.png`}
              alt={`${project.name} homepage`}
              className="w-full rounded-2xl border border-white/10 shadow-2xl"
            />
          </Fade>
        </section>

        {/* ── Project overview ─────────────────────────────────── */}
        <section className="bg-[var(--lav)] px-5 py-20 text-[var(--ink)] md:px-10 md:py-28">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-14 md:grid-cols-12">
            <Fade className="md:col-span-4">
              <p className="font-mono2 text-[11px] uppercase tracking-[0.14em] text-[var(--blue)]">
                Project overview
              </p>
              <dl className="mt-8 space-y-6">
                {[
                  ['Client', project.name],
                  ['Engagement', project.year],
                  ['Role', project.role],
                  ['Live site', project.url.replace('https://www.', '')],
                ].map(([k, v]) => (
                  <div key={k} className="border-t border-[var(--light-line)] pt-4">
                    <dt className="font-mono2 text-[10px] uppercase tracking-[0.12em] text-[var(--lav-dim)]">
                      {k}
                    </dt>
                    <dd className="mt-1.5 text-sm font-light">{v}</dd>
                  </div>
                ))}
                <div className="border-t border-[var(--light-line)] pt-4">
                  <dt className="font-mono2 text-[10px] uppercase tracking-[0.12em] text-[var(--lav-dim)]">
                    Deliverables
                  </dt>
                  <dd className="mt-2 flex flex-wrap gap-1.5">
                    {project.deliverables.map((d) => (
                      <span
                        key={d}
                        className="rounded-full border border-[var(--light-line)] px-3 py-1 text-[11px] font-light text-[var(--lav-dim)]"
                      >
                        {d}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>
            </Fade>
            <Fade delay={0.1} className="md:col-span-7 md:col-start-6">
              <p className="text-2xl font-extralight leading-relaxed md:text-3xl">
                {project.overview}
              </p>
              <a
                href={project.url}
                target="_blank"
                rel="noreferrer"
                data-cursor="Visit"
                className="mt-8 inline-flex items-center gap-2 text-sm font-light text-[var(--blue)] underline-offset-4 hover:underline"
              >
                Visit live site ↗
              </a>
            </Fade>
          </div>
        </section>

        {/* ── The challenge ────────────────────────────────────── */}
        <section className="bg-[var(--navy)] px-5 py-20 md:px-10 md:py-28">
          <div className="mx-auto max-w-6xl">
            <Fade>
              <p className="font-mono2 text-[11px] uppercase tracking-[0.14em] text-[var(--violet)]">
                The challenge
              </p>
              <p className="mt-7 max-w-3xl text-xl font-light leading-relaxed text-[var(--paper)] md:text-2xl">
                {project.challenge}
              </p>
            </Fade>
            <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--line)] md:grid-cols-3">
              {project.approach.map((a, i) => (
                <Fade key={a.title} delay={i * 0.08} className="bg-[var(--navy)]">
                  <div className="h-full p-7 md:p-8">
                    <span className="grad-text font-mono2 text-[11px]">0{i + 1}</span>
                    <h3 className="mt-4 text-xl font-light text-white">{a.title}</h3>
                    <p className="mt-3 text-sm font-light leading-relaxed text-[var(--paper-dim)]">
                      {a.desc}
                    </p>
                  </div>
                </Fade>
              ))}
            </div>
          </div>
        </section>

        {/* mid screenshots */}
        <section className="bg-[var(--navy)] px-5 pb-24 md:px-10 md:pb-32">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-2">
            {project.shots.slice(1).map((s, i) => (
              <Fade key={s} delay={i * 0.1}>
                <img
                  src={`/work/${s}.png`}
                  alt={`${project.name} design detail ${i + 1}`}
                  className="w-full rounded-2xl border border-[var(--line)]"
                />
              </Fade>
            ))}
          </div>
        </section>

        {/* ── Design process ───────────────────────────────────── */}
        <section className="bg-[var(--lav)] px-5 py-20 text-[var(--ink)] md:px-10 md:py-28">
          <div className="mx-auto max-w-6xl">
            <Fade className="text-center">
              <p className="font-mono2 text-[11px] uppercase tracking-[0.14em] text-[var(--blue)]">
                How it was designed
              </p>
              <h2 className="mt-5 text-4xl font-extralight tracking-[-0.01em] md:text-6xl">
                The design <span className="grad-text font-light">process</span>
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-sm font-light leading-relaxed text-[var(--lav-dim)] md:text-base">
                The same discipline behind every engagement — intentional
                decisions, validated options, no guesswork shipped.
              </p>
            </Fade>
            <div className="mt-16 space-y-0">
              {project.process.map((step, i) => (
                <Fade key={step.n} delay={i * 0.05}>
                  <div className="grid grid-cols-12 items-start gap-4 border-t border-[var(--light-line)] py-8 last:border-b md:py-10">
                    <span className="grad-text col-span-3 font-mono2 text-sm md:col-span-1">
                      {step.n}
                    </span>
                    <h3 className="col-span-9 text-2xl font-extralight md:col-span-3 md:text-4xl">
                      {step.name}
                    </h3>
                    <p className="col-span-9 col-start-4 mt-2 max-w-2xl text-sm font-light leading-relaxed text-[var(--lav-dim)] md:col-span-7 md:col-start-6 md:mt-0 md:text-base">
                      {step.desc}
                    </p>
                  </div>
                </Fade>
              ))}
            </div>
          </div>
        </section>

        {/* ── Outcomes ─────────────────────────────────────────── */}
        <section className="bg-[var(--navy)] px-5 py-20 md:px-10 md:py-28">
          <div className="mx-auto max-w-6xl">
            <Fade className="text-center">
              <p className="font-mono2 text-[11px] uppercase tracking-[0.14em] text-[var(--violet)]">
                The outcome
              </p>
            </Fade>
            <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--line)] sm:grid-cols-3">
              {project.outcomes.map((o, i) => (
                <Fade key={o.label} delay={i * 0.08} className="bg-[var(--navy)]">
                  <div className="flex flex-col items-center gap-2 px-6 py-12 text-center">
                    <span className="grad-text text-5xl font-extralight md:text-6xl">{o.value}</span>
                    <span className="font-mono2 text-[10px] uppercase tracking-[0.12em] text-[var(--paper-dim)]">
                      {o.label}
                    </span>
                  </div>
                </Fade>
              ))}
            </div>
          </div>
        </section>

        {/* ── Next project ─────────────────────────────────────── */}
        <section className="bg-[var(--lav)] px-5 py-20 text-[var(--ink)] md:px-10 md:py-28">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <Fade>
              <p className="font-mono2 text-[11px] uppercase tracking-[0.14em] text-[var(--blue)]">
                Next case study
              </p>
              <Link to={`/work/${next.slug}`} data-cursor="Next" className="group mt-4 block">
                <span className="text-4xl font-extralight tracking-[-0.01em] transition-colors group-hover:text-[var(--blue)] md:text-6xl">
                  {next.name} <span className="inline-block transition-transform duration-300 group-hover:translate-x-2">→</span>
                </span>
              </Link>
            </Fade>
            <Fade delay={0.1}>
              <a href={mailto('New project')} data-cursor="Start" className="btn-pill">
                Start your project <span aria-hidden>→</span>
              </a>
            </Fade>
          </div>
        </section>
      </Layout>
    </>
  )
}
