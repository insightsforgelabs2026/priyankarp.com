export const CONTACT_EMAIL = 'hello@priyankarp.com'
export const DISPLAY_EMAIL = 'hello@priyankarp.com'

export const mailto = (subject?: string) =>
  `mailto:${CONTACT_EMAIL}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`

// Form delivery endpoint (FormSubmit AJAX). Every enquiry is delivered to
// hello@priyankarp.com only — a single intended recipient, no duplicates.
// The first submission triggers a one-time activation email to that inbox;
// click "Activate" once, then delivery is automatic.
export const FORM_ENDPOINTS = [
  'https://formsubmit.co/ajax/hello@priyankarp.com',
]
