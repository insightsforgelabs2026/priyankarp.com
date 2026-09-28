import { type Industry } from '@/data/industries'
/**
 * Industry representations — each industry as a small typographic/system
 * mark built from interface vocabulary, not illustration.
 * Light-surface variant of the dark Industries grid style.
 */


function Mark({ kind }: { kind: Industry['mark'] }) {
  const base = 'border-[var(--border-strong)]'
  const acc = 'bg-[var(--brand)]'
  const dim = 'bg-[var(--border-strong)]'
  switch (kind) {
    case 'grid':
      return (
        <div className="grid h-8 w-8 grid-cols-3 gap-[3px]">
          {Array.from({ length: 9 }).map((_, i) => (
            <div key={i} className={i === 4 ? acc : dim} />
          ))}
        </div>
      )
    case 'pulse':
      return (
        <svg viewBox="0 0 32 24" className="h-8 w-10" aria-hidden>
          <polyline points="0,12 8,12 12,4 16,20 20,12 32,12" fill="none" stroke="var(--brand)" strokeWidth="2" />
        </svg>
      )
    case 'cart':
      return (
        <div className="space-y-1">
          <div className="flex items-center gap-1">
            <div className={`h-3 w-4 border ${base}`} />
            <div className={`h-1.5 w-3 ${acc}`} />
          </div>
          <div className="flex gap-1 pl-1">
            <div className={`h-1.5 w-1.5 rounded-full ${dim}`} />
            <div className={`h-1.5 w-1.5 rounded-full ${dim}`} />
          </div>
        </div>
      )
    case 'nodes':
      return (
        <svg viewBox="0 0 32 24" className="h-8 w-10" aria-hidden>
          <circle cx="6" cy="6" r="2.5" fill="var(--brand)" />
          <circle cx="26" cy="6" r="2.5" fill="var(--border-strong)" />
          <circle cx="16" cy="18" r="2.5" fill="var(--border-strong)" />
          <line x1="8" y1="7" x2="14" y2="16" stroke="var(--border-strong)" strokeWidth="1.2" />
          <line x1="24" y1="7" x2="18" y2="16" stroke="var(--border-strong)" strokeWidth="1.2" />
          <line x1="8.5" y1="6" x2="23.5" y2="6" stroke="var(--border-strong)" strokeWidth="1.2" />
        </svg>
      )
    case 'pad':
      return (
        <svg viewBox="0 0 32 20" className="h-7 w-11" aria-hidden>
          <rect x="1" y="3" width="30" height="14" rx="7" fill="none" stroke="var(--border-strong)" strokeWidth="1.5" />
          <line x1="8" y1="7" x2="8" y2="13" stroke="var(--brand)" strokeWidth="2" />
          <line x1="5" y1="10" x2="11" y2="10" stroke="var(--brand)" strokeWidth="2" />
          <circle cx="23" cy="8" r="1.6" fill="var(--brand)" />
          <circle cx="26.5" cy="11.5" r="1.6" fill="var(--border-strong)" />
        </svg>
      )
    case 'funnel':
      return (
        <div className="flex flex-col items-center gap-1">
          <div className={`h-1.5 w-10 ${dim}`} />
          <div className={`h-1.5 w-7 ${dim}`} />
          <div className={`h-1.5 w-4 ${acc}`} />
          <div className={`h-2.5 w-1.5 ${acc}`} />
        </div>
      )
    case 'dash':
      return (
        <svg viewBox="0 0 32 20" className="h-7 w-11" aria-hidden>
          <path d="M4 16 A 12 12 0 0 1 28 16" fill="none" stroke="var(--border-strong)" strokeWidth="1.5" />
          <line x1="16" y1="16" x2="23" y2="8" stroke="var(--brand)" strokeWidth="2" />
          <circle cx="16" cy="16" r="2" fill="var(--brand)" />
        </svg>
      )
    case 'org':
      return (
        <svg viewBox="0 0 32 24" className="h-8 w-10" aria-hidden>
          <rect x="12" y="1" width="8" height="4" fill="var(--brand)" />
          <rect x="2" y="18" width="8" height="4" fill="var(--border-strong)" />
          <rect x="12" y="18" width="8" height="4" fill="var(--border-strong)" />
          <rect x="22" y="18" width="8" height="4" fill="var(--border-strong)" />
          <line x1="16" y1="5" x2="16" y2="12" stroke="var(--border-strong)" strokeWidth="1.2" />
          <line x1="6" y1="12" x2="26" y2="12" stroke="var(--border-strong)" strokeWidth="1.2" />
          <line x1="6" y1="12" x2="6" y2="18" stroke="var(--border-strong)" strokeWidth="1.2" />
          <line x1="26" y1="12" x2="26" y2="18" stroke="var(--border-strong)" strokeWidth="1.2" />
        </svg>
      )
  }
}

export function IndustryMark({ mark }: { mark: Industry['mark'] }) {
  return <Mark kind={mark} />
}
