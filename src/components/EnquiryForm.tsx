import { useState, type FormEvent } from 'react'
import { CONTACT_EMAIL, FORM_ENDPOINTS } from '@/lib/site'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'

interface FormState {
  name: string
  email: string
  company: string
  phone: string
  message: string
}

const initial: FormState = { name: '', email: '', company: '', phone: '', message: '' }

/**
 * EnquiryForm — the shared project-enquiry form, used on /contact and the
 * homepage Next Step section. Fields: Name, Business Email, Company Email,
 * Mobile Number (required) and Additional Comments. Validation, honeypot and
 * delivery endpoints are identical in both placements.
 */
export default function EnquiryForm({ dark = false, idPrefix = 'f' }: { dark?: boolean; idPrefix?: string }) {
  const [form, setForm] = useState<FormState>(initial)
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({})
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)
  const [sendError, setSendError] = useState(false)
  const [honey, setHoney] = useState('')

  const labelCls = `mb-2 block text-[13px] font-semibold uppercase tracking-[0.08em] ${dark ? 'text-[var(--on-dark)]' : 'text-[var(--ink)]'}`
  const errCls = `mt-1.5 text-sm font-semibold ${dark ? 'text-[var(--danger-on-dark)]' : 'text-[var(--danger)]'}`

  const set = (k: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [k]: e.target.value })

  const validate = () => {
    const e: Partial<Record<keyof FormState, string>> = {}
    if (!form.name.trim()) e.name = 'Your name, please.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'A valid business email address, please.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.company)) e.company = 'A valid company email address, please.'
    if (!form.phone.trim()) e.phone = 'Your mobile number, please.'
    else if (!/^[+()\-.\s\d]{7,18}$/.test(form.phone.trim())) e.phone = 'A valid mobile number, please — digits, spaces and + only.'
    if (form.message.trim().length < 10) e.message = 'A sentence or two about the project, please.'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const submit = async (ev: FormEvent) => {
    ev.preventDefault()
    if (!validate()) return
    if (honey) return // spam trap
    setSending(true)
    setSendError(false)
    try {
      const payload = {
        name: form.name,
        email: form.email,
        companyEmail: form.company,
        phone: form.phone,
        message: form.message,
        _subject: `Project enquiry — ${form.name}`,
      }
      // Resolve success on the first endpoint that accepts — a slow secondary
      // endpoint must never leave the visitor stuck on "Sending…".
      await Promise.any(
        FORM_ENDPOINTS.map((ep) =>
          fetch(ep, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify(payload),
          }).then((r) => (r.ok ? r : Promise.reject(r.status))),
        ),
      )
      setSent(true)
    } catch {
      setSendError(true)
    } finally {
      setSending(false)
    }
  }

  if (sent) {
    return (
      <div className={`rounded-[var(--r-xl)] border p-8 md:p-10 ${dark ? 'border-[var(--on-dark-line)] bg-white/5' : 'border-[var(--border)] bg-[var(--surface)]'}`}>
        <h2 className={`t-sub ${dark ? 'text-[var(--on-dark)]' : 'text-[var(--ink)]'}`}>Message received.</h2>
        <p className={`mt-3 text-base ${dark ? 'text-[var(--on-dark-dim)]' : 'text-[var(--text-secondary)]'}`}>
          Thanks, {form.name.split(' ')[0]}. If it’s urgent, write directly to{' '}
          <a href={`mailto:${CONTACT_EMAIL}`} className={`u-link font-semibold ${dark ? 'text-[var(--brand-on-dark)]' : 'text-[var(--brand)]'}`}>{CONTACT_EMAIL}</a>.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={submit} noValidate className={`space-y-7 ${dark ? 'enquiry-dark' : ''}`}>
      <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
        <div>
          <Label htmlFor={`${idPrefix}-name`} className={labelCls}>Name *</Label>
          <Input id={`${idPrefix}-name`} type="text" value={form.name} onChange={set('name')} aria-invalid={!!errors.name} aria-describedby={errors.name ? `${idPrefix}-e-name` : undefined} autoComplete="name" />
          {errors.name && <p id={`${idPrefix}-e-name`} role="alert" className={errCls}>{errors.name}</p>}
        </div>
        <div>
          <Label htmlFor={`${idPrefix}-email`} className={labelCls}>Business Email *</Label>
          <Input id={`${idPrefix}-email`} type="email" value={form.email} onChange={set('email')} aria-invalid={!!errors.email} aria-describedby={errors.email ? `${idPrefix}-e-email` : undefined} autoComplete="email" />
          {errors.email && <p id={`${idPrefix}-e-email`} role="alert" className={errCls}>{errors.email}</p>}
        </div>
      </div>
      <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
        <div>
          <Label htmlFor={`${idPrefix}-company`} className={labelCls}>Company Email *</Label>
          <Input id={`${idPrefix}-company`} type="email" value={form.company} onChange={set('company')} aria-invalid={!!errors.company} aria-describedby={errors.company ? `${idPrefix}-e-company` : undefined} autoComplete="email" />
          {errors.company && <p id={`${idPrefix}-e-company`} role="alert" className={errCls}>{errors.company}</p>}
        </div>
        <div>
          <Label htmlFor={`${idPrefix}-phone`} className={labelCls}>Mobile Number *</Label>
          <Input id={`${idPrefix}-phone`} type="tel" value={form.phone} onChange={set('phone')} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? `${idPrefix}-e-phone` : undefined} autoComplete="tel" />
          {errors.phone && <p id={`${idPrefix}-e-phone`} role="alert" className={errCls}>{errors.phone}</p>}
        </div>
      </div>
      <div>
        <Label htmlFor={`${idPrefix}-message`} className={labelCls}>Additional Comments *</Label>
        <Textarea id={`${idPrefix}-message`} rows={5} value={form.message} onChange={set('message')} aria-invalid={!!errors.message} aria-describedby={errors.message ? `${idPrefix}-e-message` : undefined} placeholder="What are you building, what’s not working about it, and what would success look like?" />
        {errors.message && <p id={`${idPrefix}-e-message`} role="alert" className={errCls}>{errors.message}</p>}
      </div>
      {/* spam trap — invisible to humans */}
      <input type="text" value={honey} onChange={(e) => setHoney(e.target.value)} className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      {sendError && (
        <p role="alert" className="rounded-md border border-[var(--danger)] bg-[var(--surface)] p-4 text-sm font-semibold text-[var(--danger)]">
          The message couldn’t be sent. Please email{' '}
          <a href={`mailto:${CONTACT_EMAIL}`} className="underline">{CONTACT_EMAIL}</a> directly.
        </p>
      )}
      <Button type="submit" size="lg" disabled={sending} aria-disabled={sending}>
        {sending ? 'Sending…' : 'Start the conversation →'}
      </Button>
    </form>
  )
}
