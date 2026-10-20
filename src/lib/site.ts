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
