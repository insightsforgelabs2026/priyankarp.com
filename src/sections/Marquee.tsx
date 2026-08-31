export default function Marquee({
  items,
  className = '',
  duration = 30,
  reverse = false,
}: {
  items: string[]
  className?: string
  duration?: number
  reverse?: boolean
}) {
  const row = (key: string) => (
    <div key={key} className="flex shrink-0 items-center">
      {items.map((it, i) => (
        <span key={i} className="flex items-center">
          <span className="whitespace-nowrap px-6 md:px-10">{it}</span>
          <span className="text-[var(--signal)]">✦</span>
        </span>
      ))}
    </div>
  )
  return (
    <div className={`overflow-hidden border-y border-[var(--line)] py-4 md:py-5 ${className}`}>
      <div
        className={`marquee-track ${reverse ? 'marquee-reverse' : ''}`}
        style={{ ['--marquee-dur' as string]: `${duration}s` }}
      >
        {row('a')}
        {row('b')}
      </div>
    </div>
  )
}
