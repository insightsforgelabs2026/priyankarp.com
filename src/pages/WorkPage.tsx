import { Link } from 'react-router'
import Layout from '@/sections/Layout'
import PageHero from '@/sections/PageHero'
import { projects } from '@/data/projects'
import { Reveal } from '@/components/Reveal'
import { Badge } from '@/components/ui/badge'

/** Work archive — the studio's project record, presented like an index. */
export default function WorkPage() {
  return (
    <Layout>
      <PageHero
        banner="work"
        label="Work"
        title="Product design, from problem to working experience."
        lede="Selected projects across analytics and learning products — what needed to be solved, how I approached the work and what I delivered. Fewer case studies than most studios, by choice: only work I led end to end, on live products you can click through and verify."
      />
      <section className="py-14 md:py-20" aria-label="Case studies">
        <div className="space-y-16 md:space-y-24">
          {projects.map((p, i) => (
            <Reveal key={p.slug}>
              <article>
                {/* Full-bleed poster — the work itself is the visual */}
                <Link to={`/work/${p.slug}`} className="group block" aria-label={`${p.name} case study`}>
                  <div className="overflow-hidden">
                    <div className="aspect-[16/10] w-full">
                      <img
                        src={`/work/${p.shots[0]}.webp`}
                        alt={`${p.name} — ${p.tagline}`}
                        width={p.slug === 'dawnpulse' ? 1920 : 2160}
                        height={p.slug === 'dawnpulse' ? 1080 : 1350}
                        loading={i === 0 ? 'eager' : 'lazy'}
                        fetchPriority={i === 0 ? 'high' : 'auto'}
                        className="h-full w-full object-cover object-top transition-transform duration-700 img-fade group-hover:scale-[1.015]"
                      />
                    </div>
                  </div>
                </Link>
                {/* Metadata row — editorial, under the poster */}
                <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-6 px-5 pt-8 md:grid-cols-12 md:gap-10 md:px-10 md:pt-10">
                  <div className="md:col-span-5">
                    <Badge variant="secondary" className="font-semibold tracking-wide">{p.category}</Badge>
                    <h2 className="t-sec mt-3 text-[var(--ink)]">
                      <Link to={`/work/${p.slug}`} className="u-link">{p.name}</Link>
                    </h2>
                    <p className="mt-3 max-w-md text-[15px] text-[var(--text-secondary)]">{p.result}.</p>
                  </div>
                  <div className="md:col-span-5">
                    <dl className="space-y-2.5 border-t border-[var(--border)] pt-5 text-[13px]">
                      <div className="flex gap-3">
                        <dt className="w-24 shrink-0 font-semibold text-[var(--text-muted)]">Role</dt>
                        <dd className="text-[var(--ink)]">{p.role}</dd>
                      </div>
                      <div className="flex gap-3">
                        <dt className="w-24 shrink-0 font-semibold text-[var(--text-muted)]">Scope</dt>
                        <dd className="text-[var(--ink)]">{p.scope.join(', ')}</dd>
                      </div>
                      <div className="flex gap-3">
                        <dt className="w-24 shrink-0 font-semibold text-[var(--text-muted)]">Year</dt>
                        <dd className="text-[var(--ink)]">{p.year}</dd>
                      </div>
                    </dl>
                  </div>
                  <div className="flex items-end gap-5 md:col-span-2 md:justify-end">
                    <Link to={`/work/${p.slug}`} className="u-link inline-block text-sm font-semibold text-[var(--brand)]">
                      Read the case study →
                    </Link>
                    {p.liveUrl && (
                      <a href={p.liveUrl} target="_blank" rel="noreferrer" className="u-link inline-block text-sm font-semibold text-[var(--ink)]">
                        View it live ↗
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </Layout>
  )
}
