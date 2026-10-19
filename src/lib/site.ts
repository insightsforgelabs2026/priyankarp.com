export const CONTACT_EMAIL = 'hello@priyankarp.com'
export const DISPLAY_EMAIL = 'hello@priyankarp.com'

export const mailto = (subject?: string) =>
  `mailto:${CONTACT_EMAIL}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`

// Form delivery endpoints (FormSubmit AJAX). Each address receives every
// enquiry. First submission to each address triggers a one-time activation
// email — click "Activate" in each inbox once, then delivery is automatic.
export const FORM_ENDPOINTS = [
  'https://formsubmit.co/ajax/hello@priyankarp.com',
  'https://formsubmit.co/ajax/hello@insightsforgelabs.com',
]

/**
 * Booking link. [[REPLACE: booking URL with timezone auto-detect]] —
 * falls back to the contact page until the real booking URL is supplied.
 */
export const BOOKING_URL = '/contact'

/** Fires a booking-click analytics event (dataLayer / Plausible if present). */
export function trackBookingClick(source: string) {
  const w = window as unknown as {
    dataLayer?: Record<string, unknown>[]
    plausible?: (event: string, opts?: { props?: Record<string, string> }) => void
  }
  w.dataLayer?.push({ event: 'booking_click', source })
  w.plausible?.('booking_click', { props: { source } })
}
