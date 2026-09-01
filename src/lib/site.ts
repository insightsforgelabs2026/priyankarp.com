export const CONTACT_EMAIL = 'priyankar.potladurthi@gmail.com'
export const DISPLAY_EMAIL = 'hello@priyankarp.com'

export const mailto = (subject?: string) =>
  `mailto:${CONTACT_EMAIL}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`

// Optional form endpoint (Formspree / Basin / Netlify Forms / any service
// that accepts a POST and forwards email). Leave empty to keep the
// mailto-based flow. Set this after creating the form on your provider —
// e.g. 'https://formspree.io/f/your-id'. Never put credentials here.
export const FORM_ENDPOINT = ''
