/**
 * SectionTag — the consistent editorial section tag used across pages:
 * a small green dot, an uppercase micro-label in primary green, and a
 * 1px hairline rule extending to the right. A text treatment, not a
 * pill or badge.
 */
export default function SectionTag({
  label,
  onDark = false,
  className = '',
}: {
  label: string
  onDark?: boolean
  className?: string
}) {
  return (
    <p className={`flex items-center gap-3 ${className}`}>
      <span
        aria-hidden
        className={`h-1.5 w-1.5 shrink-0 rounded-full ${onDark ? 'bg-[var(--brand-on-dark)]' : 'bg-[var(--brand)]'}`}
      />
      <span
        className={`text-[12px] font-semibold uppercase tracking-[0.12em] ${
          onDark ? 'text-[var(--brand-on-dark)]' : 'text-[var(--brand-text)]'
        }`}
      >
        {label}
      </span>
      <span
        aria-hidden
        className={`h-px flex-1 ${onDark ? 'bg-[var(--on-dark-line)]' : 'bg-[var(--border)]'}`}
      />
    </p>
  )
}
