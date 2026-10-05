/**
 * Text rollover — two stacked copies slide on hover (300ms, editorial ease).
 * Used on primary interactive text: nav links, key buttons. Reduced-motion
 * is honored globally (transitions collapse via the root media query).
 */
export function Rollover({ text, className = '' }: { text: string; className?: string }) {
  return (
    <span className={`rollover ${className}`}>
      <span className="rollover-inner">
        <span>{text}</span>
        <span aria-hidden="true">{text}</span>
      </span>
    </span>
  )
}
