/**
 * Tiny privacy-friendly analytics shim. If a Plausible-compatible script is
 * loaded (see the commented-out tag in index.html), events are forwarded with
 * string props only. Otherwise track() is a no-op. No queueing, no cookies,
 * no personal data: never pass form field values or any PII as props.
 */

declare global {
  interface Window {
    plausible?: (event: string, options?: { props?: Record<string, string> }) => void
  }
}

export function track(event: string, props?: Record<string, string>) {
  try {
    if (typeof window !== 'undefined' && typeof window.plausible === 'function') {
      window.plausible(event, props ? { props } : undefined)
    }
  } catch {
    // analytics must never break the site
  }
}
