import { siteConfig } from '@/config/site'

export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())
/** Indian 10-digit mobile, optional +91 / 0 prefix */
export const isIndianMobile = (v: string) => /^(?:\+?91[\s-]?|0)?[6-9]\d{9}$/.test(v.replace(/[\s-]/g, ''))

export type SubmitResult = { ok: true; via: 'api' | 'email' } | { ok: false; error: string }

/**
 * Sends a form. With an endpoint configured (VITE_FORM_ENDPOINT / VITE_NEWSLETTER_ENDPOINT) it POSTs JSON.
 * Without one it opens the visitor's email app with the message pre-filled to the support address,
 * so the button always does something real.
 */
export async function submitForm(kind: 'enquiry' | 'newsletter', data: Record<string, string>): Promise<SubmitResult> {
  const endpoint = kind === 'enquiry' ? siteConfig.formEndpoint : siteConfig.newsletterEndpoint
  if (endpoint) {
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ kind, ...data, page: window.location.pathname }),
      })
      if (!res.ok) return { ok: false, error: 'We could not send that just now. Please try again or email us directly.' }
      return { ok: true, via: 'api' }
    } catch {
      return { ok: false, error: 'Network error. Please check your connection and try again.' }
    }
  }
  const subject = kind === 'enquiry' ? `Website enquiry${data.product ? ` — ${data.product}` : ''}` : 'Newsletter sign-up'
  const body = Object.entries(data)
    .filter(([, v]) => v)
    .map(([k, v]) => `${k[0].toUpperCase()}${k.slice(1)}: ${v}`)
    .join('\n')
  window.location.href = `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  return { ok: true, via: 'email' }
}
