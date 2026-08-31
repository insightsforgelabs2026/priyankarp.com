import { MaskText, Fade } from '@/components/anim'

function DawnPulseArt() {
  return (
    <div className="pointer-events-none absolute inset-0 flex items-center justify-center transition-transform duration-700 ease-out group-hover:scale-[1.035]">
      {/* glass dashboard card */}
      <div className="relative w-[68%] max-w-[620px] rounded-2xl border border-white/25 bg-white/10 p-5 shadow-2xl backdrop-blur-md md:p-7">
        <div className="flex items-center justify-between font-mono2 text-[9px] text-white/80 md:text-[10px]">
          <span>DawnPulse — Morning brief</span>
          <span>06:42 AM</span>
        </div>
        <div className="mt-5 flex items-end gap-2 md:gap-3" aria-hidden>
          {[34, 58, 42, 76, 52, 88, 64, 95, 70, 48, 82, 60].map((h, i) => (
            <div key={i} className="flex-1 rounded-sm bg-white/85" style={{ height: `${h * 1.4}px`, opacity: 0.35 + (h / 100) * 0.65 }} />
          ))}
        </div>
        <div className="mt-5 flex gap-2">
          {['Sleep', 'Focus', 'Energy'].map((t) => (
            <span key={t} className="rounded-full border border-white/40 px-3 py-1 font-mono2 text-[9px] text-white/90">
              {t}
            </span>
          ))}
        </div>
        {/* orbit ring */}
        <div className="absolute -right-10 -top-10 hidden h-24 w-24 items-center justify-center rounded-full border border-white/30 md:flex">
          <div className="h-10 w-10 rounded-full bg-[#ffb03a]" />
        </div>
      </div>
      <span className="absolute left-[8%] top-[14%] font-mono2 text-[10px] text-white/70">
        fig. 01 — data viz system
      </span>
      <span className="absolute bottom-[16%] right-[10%] font-mono2 text-[10px] text-white/70">
        fig. 02 — habit engine
      </span>
    </div>
  )
}

function FrameworkFirstArt() {
  return (
    <div className="pointer-events-none absolute inset-0 flex items-center justify-center transition-transform duration-700 ease-out group-hover:scale-[1.035]">
      <div className="relative grid w-[70%] max-w-[640px] grid-cols-3 gap-3 md:gap-4">
        {['Button / Primary', 'Input / Search', 'Card / Metric', 'Modal / Confirm', 'Tabs / Nav', 'Toast / Alert'].map(
          (t, i) => (
            <div key={i} className="rounded-lg border-2 border-[#0e0e0e] bg-[#c8f04a] p-3 md:p-4">
              <div className="flex gap-1.5" aria-hidden>
                <span className="h-2 w-2 rounded-full bg-[#0e0e0e]" />
                <span className="h-2 w-2 rounded-full border border-[#0e0e0e]" />
              </div>
              <div className="mt-3 h-6 rounded border-2 border-dashed border-[#0e0e0e]/60 md:h-8" aria-hidden />
              <p className="mt-3 font-mono2 text-[8px] text-[#0e0e0e] md:text-[9px]">{t}</p>
            </div>
          )
        )}
        <span className="absolute -left-6 -top-9 font-mono2 text-[10px] text-[#0e0e0e]/70">
          fig. 01 — component library
        </span>
      </div>
    </div>
  )
}

const projects = [
  {
    index: '001',
    title: 'DawnPulse',
    tags: 'UX Research · Product Design',
    year: '2026',
    note: 'A wellness-tech platform, rethought from first tap to daily habit.',
    art: <DawnPulseArt />,
    field: 'bg-[radial-gradient(130%_130%_at_18%_8%,#ffb03a_0%,#ff6a3d_34%,#7a2ea0_68%,#241047_100%)] text-white',
    titleClass: 'text-white',
    metaClass: 'text-white/75',
  },
  {
    index: '002',
    title: 'FrameworkFirst',
    tags: 'Design System · UX Architecture',
    year: '2026',
    note: 'A system-first UX foundation so a growing product team ships consistently.',
    art: <FrameworkFirstArt />,
    field: 'bg-[#c8f04a] text-[#0e0e0e]',
    titleClass: 'text-[#0e0e0e]',
    metaClass: 'text-[#0e0e0e]/70',
  },
]

export default function Work() {
  return (
    <section id="work" className="pt-24 md:pt-36">
      <div className="flex items-end justify-between px-5 pb-10 md:px-10">
        <MaskText
          className="font-display text-[11vw] md:text-[6.5vw]"
          lines={[
            <span key="w">
              Client <span className="text-outline">work</span>
            </span>,
          ]}
        />
        <p className="mb-2 hidden font-mono2 text-[11px] text-[var(--paper-dim)] md:block">
          (02) — Active UX engagements
        </p>
      </div>

      {projects.map((p) => (
        <article
          key={p.index}
          data-cursor="View case"
          className={`group relative flex min-h-[88svh] flex-col justify-between overflow-hidden px-5 py-8 md:px-10 md:py-10 ${p.field}`}
        >
          {p.art}
          <header className={`relative z-10 flex items-start justify-between font-mono2 text-[10px] md:text-xs ${p.metaClass}`}>
            <span>{p.index}</span>
            <span className="hidden md:inline">{p.tags}</span>
            <span>{p.year}</span>
          </header>
          <div className="relative z-10">
            <p className={`mb-3 max-w-md font-mono2 text-[10px] leading-relaxed md:text-xs ${p.metaClass}`}>
              {p.note}
            </p>
            <h3 className={`font-display text-[11.5vw] leading-[0.85] md:text-[10vw] ${p.titleClass}`}>
              {p.title}
            </h3>
          </div>
        </article>
      ))}

      <Fade className="px-5 py-8 md:px-10">
        <p className="font-mono2 text-[10px] text-[var(--paper-dim)] md:text-xs">
          * Full case studies shared on request — client work under NDA.
        </p>
      </Fade>
    </section>
  )
}
