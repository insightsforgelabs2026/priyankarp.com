import { type Service } from '@/data/services'

/**
 * Service glyphs — small system marks built from interface vocabulary,
 * matching the IndustryMark visual language (cobalt accent + neutral strokes).
 */
function Glyph({ kind }: { kind: Service['mark'] }) {
  const acc = 'var(--brand)'
  const dim = 'var(--border-strong)'
  switch (kind) {
    case 'layers': // product — stacked screens
      return (
        <svg viewBox="0 0 32 24" className="h-7 w-9" aria-hidden>
          <rect x="2" y="2" width="20" height="14" rx="2" fill="none" stroke={dim} strokeWidth="1.5" />
          <rect x="10" y="8" width="20" height="14" rx="2" fill="var(--surface)" stroke={acc} strokeWidth="1.5" />
          <line x1="14" y1="13" x2="26" y2="13" stroke={acc} strokeWidth="2" />
          <line x1="14" y1="17" x2="22" y2="17" stroke={dim} strokeWidth="2" />
        </svg>
      )
    case 'cursor': // digital — interaction
      return (
        <svg viewBox="0 0 32 24" className="h-7 w-9" aria-hidden>
          <rect x="1" y="3" width="30" height="18" rx="2" fill="none" stroke={dim} strokeWidth="1.5" />
          <line x1="1" y1="8" x2="31" y2="8" stroke={dim} strokeWidth="1.5" />
          <circle cx="5" cy="5.5" r="1.2" fill={dim} />
          <circle cx="9" cy="5.5" r="1.2" fill={dim} />
          <path d="M17 11 L17 20 L20 17 L22 21 L24 20 L22 16 L26 16 Z" fill={acc} />
        </svg>
      )
    case 'swatch': // brand — identity swatches
      return (
        <svg viewBox="0 0 32 24" className="h-7 w-9" aria-hidden>
          <rect x="3" y="4" width="10" height="16" rx="1.5" fill="none" stroke={dim} strokeWidth="1.5" />
          <rect x="16" y="4" width="10" height="10" rx="1.5" fill="none" stroke={dim} strokeWidth="1.5" />
          <rect x="16" y="17" width="10" height="3" rx="1.5" fill={acc} />
          <circle cx="8" cy="16" r="2" fill={acc} />
        </svg>
      )
    case 'nodes': // AI — connected intelligence
      return (
        <svg viewBox="0 0 32 24" className="h-7 w-9" aria-hidden>
          <circle cx="6" cy="5" r="2.5" fill={acc} />
          <circle cx="26" cy="5" r="2.5" fill={dim} />
          <circle cx="6" cy="19" r="2.5" fill={dim} />
          <circle cx="26" cy="19" r="2.5" fill={dim} />
          <circle cx="16" cy="12" r="3" fill={acc} />
          <line x1="8" y1="6" x2="13.5" y2="10.5" stroke={dim} strokeWidth="1.2" />
          <line x1="24" y1="6" x2="18.5" y2="10.5" stroke={dim} strokeWidth="1.2" />
          <line x1="8" y1="18" x2="13.5" y2="13.5" stroke={dim} strokeWidth="1.2" />
          <line x1="24" y1="18" x2="18.5" y2="13.5" stroke={dim} strokeWidth="1.2" />
        </svg>
      )
    case 'palette': // creative — expression
      return (
        <svg viewBox="0 0 32 24" className="h-7 w-9" aria-hidden>
          <circle cx="10" cy="12" r="8" fill="none" stroke={dim} strokeWidth="1.5" />
          <circle cx="8" cy="9" r="1.6" fill={acc} />
          <circle cx="13" cy="10" r="1.6" fill={dim} />
          <circle cx="10" cy="15" r="1.6" fill={dim} />
          <path d="M20 6 L29 18 L20 18 Z" fill="none" stroke={acc} strokeWidth="1.5" />
        </svg>
      )
  }
}

export function ServiceMark({ mark }: { mark: Service['mark'] }) {
  return (
    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[10px] border border-[var(--border)] bg-[var(--bg)] transition-colors duration-300 group-hover:border-[var(--brand)] group-hover:bg-[var(--brand-tint)]">
      <Glyph kind={mark} />
    </span>
  )
}
