export const CONTACT_EMAIL = 'priyankar.potladurthi@gmail.com'
export const DISPLAY_EMAIL = 'hello@priyankarp.com'

export const mailto = (subject?: string) =>
  `mailto:${CONTACT_EMAIL}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`
