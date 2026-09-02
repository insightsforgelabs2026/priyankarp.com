export const CONTACT_EMAIL = 'hello@priyankarp.com'
export const DISPLAY_EMAIL = 'hello@priyankarp.com'

export const mailto = (subject?: string) =>
  `mailto:${CONTACT_EMAIL}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`

// Form delivery endpoint (Web3Forms / Formspree / any service that accepts
// a JSON POST and forwards email). Leave empty to keep the mailto fallback.
// e.g. 'https://api.web3forms.com/submit' with access_key field added in
// ContactPage, or 'https://formspree.io/f/your-id'.
export const FORM_ENDPOINT = 'https://formsubmit.co/ajax/hello@priyankarp.com'
