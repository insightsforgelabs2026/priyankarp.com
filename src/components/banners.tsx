/**
 * Banner visuals — bespoke, content-driven compositions (brief §14/§36).
 * Every visual communicates the idea of its page. All aria-hidden:
 * the meaning is always carried by adjacent real text.
 *
 *  ComplexityClarity  — fragments organize into a system (home, signature)
 *  IdeasExperiences   — abstract idea blocks become a browser window (work)
 *  PiecesInterlock    — one discipline rarely solves it: pieces lock together (services)
 *  IterativeLoop      — the design loop as a circle of blocks (approach)
 *  IdeasNotes         — an editorial spread forming (insights)
 *  Conversation       — two voices resolving into one message (contact)
 */

function Arrow({ dark }: { dark?: boolean }) {
  return (
    <span aria-hidden className={`self-center text-xl font-bold ${dark ? 'text-[var(--lime)]' : 'text-[var(--brand)]'}`}>
      →
    </span>
  )
}

/** HOME — Complexity → Structure → Clarity boards */
export function ComplexityClarity() {
  const INK = 'border border-[var(--ink)]'
  const PALE = 'bg-[var(--pale-cobalt)] border border-[var(--brand)]/40'
  const COBALT = 'bg-[var(--brand)]'
  type F = { x: number; y: number; w: number; h: number; r: number; cls: string }
  const complexity: F[] = [
    { x: 8, y: 12, w: 30, h: 10, r: -14, cls: INK }, { x: 52, y: 6, w: 22, h: 22, r: 9, cls: PALE },
    { x: 20, y: 38, w: 14, h: 14, r: 24, cls: INK }, { x: 58, y: 42, w: 34, h: 8, r: -7, cls: INK },
    { x: 10, y: 62, w: 26, h: 12, r: 12, cls: PALE }, { x: 66, y: 66, w: 16, h: 16, r: -20, cls: INK },
    { x: 34, y: 78, w: 38, h: 9, r: 5, cls: INK }, { x: 80, y: 26, w: 10, h: 10, r: 30, cls: COBALT },
  ]
  const structure: F[] = [
    { x: 10, y: 12, w: 30, h: 10, r: -3, cls: INK }, { x: 52, y: 10, w: 22, h: 22, r: 2, cls: PALE },
    { x: 12, y: 38, w: 14, h: 14, r: 3, cls: INK }, { x: 56, y: 44, w: 34, h: 8, r: -1, cls: INK },
    { x: 10, y: 62, w: 26, h: 12, r: 2, cls: PALE }, { x: 66, y: 66, w: 16, h: 16, r: -2, cls: INK },
    { x: 34, y: 80, w: 38, h: 9, r: 0, cls: INK }, { x: 80, y: 26, w: 10, h: 10, r: 4, cls: COBALT },
  ]
  const clarity: F[] = [
    { x: 10, y: 12, w: 36, h: 10, r: 0, cls: INK }, { x: 54, y: 12, w: 36, h: 10, r: 0, cls: INK },
    { x: 10, y: 34, w: 17, h: 17, r: 0, cls: PALE }, { x: 33, y: 34, w: 17, h: 17, r: 0, cls: PALE },
    { x: 56, y: 34, w: 34, h: 17, r: 0, cls: INK }, { x: 10, y: 63, w: 55, h: 12, r: 0, cls: INK },
    { x: 71, y: 63, w: 19, h: 12, r: 0, cls: COBALT }, { x: 10, y: 84, w: 80, h: 6, r: 0, cls: PALE },
  ]
  const boards: { frags: F[]; label: string; final?: boolean }[] = [
    { frags: complexity, label: 'Complexity' },
    { frags: structure, label: 'Structure' },
    { frags: clarity, label: 'Clarity', final: true },
  ]
  return (
    <div aria-hidden className="grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-2 sm:gap-3">
      {boards.map((b, bi) => (
        <div key={b.label} className="contents">
          <figure className="flex min-w-0 flex-col gap-2">
            <div className={`relative aspect-[5/4] w-full bg-white ${b.final ? 'border-2 border-[var(--brand)]' : 'border border-[var(--border)]'}`}>
              {b.frags.map((f, i) => (
                <span key={i} className={`absolute block ${f.cls}`}
                  style={{ left: `${f.x}%`, top: `${f.y}%`, width: `${f.w}%`, height: `${f.h}%`, transform: `rotate(${f.r}deg)` }} />
              ))}
            </div>
            <figcaption className={`text-[10px] font-bold uppercase tracking-[0.18em] ${b.final ? 'text-[var(--brand)]' : 'text-[var(--text-muted)]'}`}>
              {b.label}
            </figcaption>
          </figure>
          {bi < boards.length - 1 && <Arrow />}
        </div>
      ))}
    </div>
  )
}

/** WORK — Ideas → Experiences: loose idea blocks resolve into a browser window */
export function IdeasExperiences() {
  const ideas = [
    { w: '38%', r: -6, pale: true }, { w: '56%', r: 4, pale: false }, { w: '30%', r: -3, pale: false },
    { w: '48%', r: 7, pale: true }, { w: '62%', r: -5, pale: false }, { w: '26%', r: 8, pale: false },
  ]
  return (
    <div aria-hidden className="grid grid-cols-[1fr_auto_1.35fr] items-center gap-3 sm:gap-5">
      <div className="flex flex-col items-start gap-2.5">
        {ideas.map((b, i) => (
          <span key={i} className={`block h-4 ${b.pale ? 'bg-[var(--pale-cobalt)]' : 'border border-[var(--ink)]'}`}
            style={{ width: b.w, transform: `rotate(${b.r}deg)` }} />
        ))}
        <span className="mt-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--text-muted)]">Ideas</span>
      </div>
      <Arrow />
      <div>
        <div className="border border-[var(--brand)] bg-white">
          <div className="flex items-center gap-1.5 border-b border-[var(--border)] px-3 py-2">
            <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]" />
            <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]" />
            <span className="h-2 w-2 rounded-full bg-[var(--brand)]" />
            <span className="ml-2 h-2.5 flex-1 rounded-full bg-[var(--pale-cobalt)]" />
          </div>
          <div className="grid grid-cols-3 gap-2 p-3">
            <span className="col-span-3 h-5 bg-[var(--brand)]" />
            <span className="h-8 bg-[var(--pale-cobalt)]" />
            <span className="h-8 border border-[var(--ink)]" />
            <span className="h-8 bg-[var(--pale-cobalt)]" />
            <span className="col-span-2 h-4 border border-[var(--ink)]" />
            <span className="h-4 bg-[var(--pale-cobalt)]" />
          </div>
        </div>
        <span className="mt-2 block text-right text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--brand)]">Experiences</span>
      </div>
    </div>
  )
}

/** SERVICES — interlocking pieces: five parts of one solution */
export function PiecesInterlock() {
  const parts = ['Brand', 'Digital', 'Product', 'AI', 'Creative']
  return (
    <div aria-hidden className="w-full">
      <div className="flex flex-wrap items-stretch gap-0">
        {parts.map((p, i) => (
          <span key={p} className="contents">
            <span
              className={`flex items-center border px-3.5 py-2.5 text-[11px] font-bold uppercase tracking-[0.1em] sm:px-5 sm:py-3 sm:text-[12px] ${
                i === parts.length - 1
                  ? 'border-[var(--brand)] bg-[var(--brand)] text-white'
                  : 'border-[var(--border-strong)] bg-white text-[var(--ink)]'
              } ${i > 0 ? '-ml-px' : ''}`}
            >
              {p}
            </span>
          </span>
        ))}
      </div>
      <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--text-muted)]">
        One problem, one connected solution
      </p>
    </div>
  )
}

/** APPROACH — the loop: iterate until it holds */
export function IterativeLoop() {
  return (
    <div aria-hidden className="flex items-center gap-4">
      <div className="relative h-28 w-28 shrink-0 md:h-36 md:w-36">
        <span className="absolute inset-0 rounded-full border-2 border-[var(--brand)]" />
        <span className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--brand)]" />
        <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--ink)]">
          Iterate
        </span>
      </div>
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          {['Understand', 'Explore', 'Test', 'Refine'].map((s, i) => (
            <span key={s} className="contents">
              <span className={`border px-2.5 py-1.5 text-[10.5px] font-bold uppercase tracking-[0.08em] ${
                i === 3 ? 'border-[var(--brand)] text-[var(--brand)]' : 'border-[var(--border-strong)] text-[var(--ink)]'
              }`}>
                {s}
              </span>
              {i < 3 && <span className="text-[var(--brand)]">→</span>}
            </span>
          ))}
        </div>
        <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--text-muted)]">
          ↺ The loop repeats inside every stage
        </p>
      </div>
    </div>
  )
}

/** INSIGHTS — an editorial spread forming */
export function IdeasNotes() {
  return (
    <div aria-hidden className="border border-[var(--border)] bg-white p-4 md:p-5">
      <div className="grid grid-cols-5 gap-3">
        <div className="col-span-3">
          <span className="block h-3 w-16 bg-[var(--brand)]" />
          <span className="mt-3 block h-5 w-full border border-[var(--ink)]" />
          <span className="mt-2 block h-5 w-4/5 border border-[var(--ink)]" />
          <span className="mt-4 block h-2.5 w-full bg-[var(--pale-cobalt)]" />
          <span className="mt-1.5 block h-2.5 w-full bg-[var(--pale-cobalt)]" />
          <span className="mt-1.5 block h-2.5 w-2/3 bg-[var(--pale-cobalt)]" />
        </div>
        <div className="col-span-2 flex flex-col gap-3">
          <span className="block h-14 bg-[var(--pale-cobalt)]" />
          <span className="block h-2.5 w-full bg-[var(--pale-cobalt)]" />
          <span className="block h-2.5 w-3/4 bg-[var(--pale-cobalt)]" />
          <span className="mt-auto block h-6 w-16 border border-[var(--brand)]" />
        </div>
      </div>
      <p className="mt-3 text-right text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--text-muted)]">
        Practice → writing
      </p>
    </div>
  )
}

/** HOME — design doesn't stop at handoff: design mock → shipped code */
export function DesignToCode() {
  return (
    <div aria-hidden className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 sm:gap-4">
      <div>
        <div className="border border-[var(--border-strong)] bg-white p-2.5">
          <span className="block h-2.5 w-3/4 bg-[var(--ink)]" />
          <span className="mt-1.5 block h-2 w-1/2 bg-[var(--pale-cobalt)]" />
          <span className="mt-1.5 block h-2 w-2/3 bg-[var(--pale-cobalt)]" />
          <span className="mt-2 block h-4 w-12 rounded-full bg-[var(--brand)]" />
        </div>
        <span className="mt-1.5 block text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--text-muted)]">Design</span>
      </div>
      <Arrow />
      <div>
        <div className="bg-[var(--bg-inverse)] p-2.5">
          <span className="block h-2 w-2/3 bg-white/30" />
          <span className="mt-1.5 block h-2 w-1/2 bg-white/30" />
          <span className="mt-1.5 block h-2 w-3/4 bg-white/30" />
          <span className="mt-2 block h-2 w-10 bg-[var(--lime)]" />
        </div>
        <span className="mt-1.5 block text-right text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--brand)]">Code</span>
      </div>
    </div>
  )
}

/** CONTACT — two voices become one conversation */export function Conversation() {
  return (
    <div aria-hidden className="flex flex-col gap-2.5">
      <span className="w-3/5 self-start rounded-2xl rounded-bl-sm border border-[var(--border-strong)] px-4 py-3">
        <span className="block h-2.5 w-4/5 bg-[var(--border)]" />
        <span className="mt-1.5 block h-2.5 w-3/5 bg-[var(--border)]" />
      </span>
      <span className="w-1/2 self-end rounded-2xl rounded-br-sm bg-[var(--brand)] px-4 py-3">
        <span className="block h-2.5 w-4/5 bg-white/80" />
        <span className="mt-1.5 block h-2.5 w-2/5 bg-white/80" />
      </span>
      <span className="mt-1 self-end text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--text-muted)]">
        A reply, not a script
      </span>
    </div>
  )
}

/** ABOUT — one practice: many disciplines resolving into a single accountable hand */
export function OnePractice() {
  const INK = 'border border-[var(--ink)]'
  const PALE = 'bg-[var(--pale-cobalt)] border border-[var(--brand)]/40'
  const disciplines = ['UX', 'UI', 'Visual', 'Front-end']
  return (
    <div aria-hidden className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 sm:gap-5">
      <div className="flex flex-col items-start gap-2.5">
        {disciplines.map((d, i) => (
          <span key={d} className={`flex h-8 items-center gap-2.5 ${i % 2 === 0 ? 'ml-0' : 'ml-4'}`}>
            <span className={`block h-4 w-14 ${i % 2 === 0 ? INK : PALE}`} style={{ transform: `rotate(${i % 2 === 0 ? -3 : 3}deg)` }} />
            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--text-muted)]">{d}</span>
          </span>
        ))}
      </div>
      <Arrow />
      <div>
        <div className="border-2 border-[var(--brand)] bg-white p-4">
          <span className="block h-5 w-3/4 bg-[var(--brand)]" />
          <span className="mt-2.5 block h-3 w-full border border-[var(--ink)]" />
          <span className="mt-2 block h-3 w-5/6 bg-[var(--pale-cobalt)]" />
          <span className="mt-2 block h-3 w-2/3 border border-[var(--ink)]" />
          <span className="mt-3.5 block h-2.5 w-1/2 bg-[var(--pale-cobalt)]" />
        </div>
        <span className="mt-2 block text-right text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--brand)]">One practice</span>
      </div>
    </div>
  )
}
