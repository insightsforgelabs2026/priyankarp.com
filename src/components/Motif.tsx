/**
 * The studio's visual motif: Problem → Decision → Interface → Outcome.
 * Used wherever a project or engagement is summarized — quiet metadata,
 * not decoration.
 */
export default function Motif({ onDark = false, className = '' }: { onDark?: boolean; className?: string }) {
  const parts = ['Problem', 'Decision', 'Interface', 'Outcome']
  return (
    <p
      className={`t-meta flex flex-wrap items-center gap-x-3 gap-y-1 ${
        onDark ? 'text-[var(--on-dark-dim)]' : 'text-[var(--text-muted)]'
      } ${className}`}
      aria-label="Problem, decision, interface, outcome"
    >
      {parts.map((p, i) => (
        <span key={p} className="flex items-center gap-3">
          <span className={onDark ? 'text-[var(--brand-on-dark)]' : 'text-[var(--brand)]'}>{p}</span>
          {i < parts.length - 1 && <span aria-hidden className="opacity-50">→</span>}
        </span>
      ))}
    </p>
  )
}
