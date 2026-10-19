import { Link } from 'react-router'
import { BOOKING_URL, trackBookingClick } from '@/lib/site'
import { Rollover } from '@/components/Rollover'

/**
 * The one primary CTA used across the site. One label, one destination,
 * one analytics event. [[REPLACE: booking URL with timezone auto-detect]]
 * in src/lib/site.ts when the real booking link exists.
 */
export function BookCall({
  label = 'Book a 20-min call',
  className = 'btn',
  source,
  arrow = true,
}: {
  label?: string
  className?: string
  source: string
  arrow?: boolean
}) {
  return (
    <Link to={BOOKING_URL} className={className} onClick={() => trackBookingClick(source)}>
      <Rollover text={label} />
      {arrow && ' →'}
    </Link>
  )
}
