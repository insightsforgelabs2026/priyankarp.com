import { useState, type FormEvent } from 'react'
import { CONTACT_EMAIL, FORM_ENDPOINTS } from '@/lib/site'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

interface FormState {
  name: string
  email: string
  company: string
  type: string
  timeline: string
  budget: string
  message: string
}

const initial: FormState = { name: '', email: '', company: '', type: '', timeline: '', budget: '', message: '' }

/**
 * EnquiryForm — the shared project-enquiry form, used on /contact and the
 * homepage Next Step section. `underline` restyles fields as quiet underlined
 * rows (reference layout) with labels inside; validation, endpoints and
 * behaviour are identical everywhere.
 */
export default function EnquiryForm({ dark = false, underline = false, idPrefix = 'f' }: { dark?: boolean; underline?: boolean; idPrefix?: string }) {
  const [form, setForm] = useState<FormState>(initial)
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({})
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)
  const [sendError, setSendError] = useState(false)
  const [honey, setHoney] = useState('')

  const labelCls = `mb-2 block text-[13px] font-semibold uppercase tracking-[0.08em] ${dark ? 'text-[var(--on-dark)]' : 'text-[var(--ink)]'}`
  const errCls = 'mt-1.5 text-sm font-semibold text-[var(--danger)]'
  // underline variant: borderless fields with a hairline rule, padded for the inline label
  const fieldCls = underline
    ? 'h-12 rounded-none border-0 border-b border-[var(--border-strong)] bg-transparent px-0 pb-2 pt-4 text-[15px] shadow-none focus-visible:ring-0 focus-visible:border-[var(--brand)]'
    : ''
  const areaCls = underline
    ? 'min-h-[96px] rounded-none border-0 border-b border-[var(--border-strong)] bg-transparent px-0 pb-2 pt-10 text-[15px] shadow-none focus-visible:ring-0 focus-visible:border-[var(--brand)]'
    : ''
  const wrapCls = underline ? 'relative' : ''
  const uLabelCls = 'pointer-events-none absolute left-0 top-4 text-[15px] font-medium text-[var(--ink)]'
  const uReqCls = 'absolute right-0 top-4 text-[15px] font-medium text-[var(--ink)]'

  const set = (k: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm({ ...form, [k]: e.target.value })

  const validate = () => {
    const e: Partial<Record<keyof FormState, string>> = {}
    if (!form.name.trim()) e.name = 'Your name, please.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'A valid email address, please.'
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
      const payload = { ...form, _subject: `Project enquiry — ${form.name}` }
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
    <form onSubmit={submit} noValidate className={`${underline ? 'space-y-9' : 'space-y-7'} ${dark ? 'enquiry-dark' : ''}`}>
      <div className={`grid grid-cols-1 ${underline ? 'gap-9' : 'gap-7 sm:grid-cols-2'}`}>
        <div className={wrapCls}>
          {underline
            ? !form.name && <Label htmlFor={`${idPrefix}-name`} className={uLabelCls}>Name</Label>
            : <Label htmlFor={`${idPrefix}-name`} className={labelCls}>Name *</Label>}
          <Input id={`${idPrefix}-name`} type="text" value={form.name} onChange={set('name')} aria-invalid={!!errors.name} aria-describedby={errors.name ? `${idPrefix}-e-name` : undefined} autoComplete="name" className={fieldCls} />
          {underline && <span aria-hidden className={uReqCls}>*</span>}
          {errors.name && <p id={`${idPrefix}-e-name`} role="alert" className={errCls}>{errors.name}</p>}
        </div>
        <div className={wrapCls}>
          {underline
            ? !form.email && <Label htmlFor={`${idPrefix}-email`} className={uLabelCls}>Email</Label>
            : <Label htmlFor={`${idPrefix}-email`} className={labelCls}>Email *</Label>}
          <Input id={`${idPrefix}-email`} type="email" value={form.email} onChange={set('email')} aria-invalid={!!errors.email} aria-describedby={errors.email ? `${idPrefix}-e-email` : undefined} autoComplete="email" className={fieldCls} />
          {underline && <span aria-hidden className={uReqCls}>*</span>}
          {errors.email && <p id={`${idPrefix}-e-email`} role="alert" className={errCls}>{errors.email}</p>}
        </div>
      </div>
      <div className={wrapCls}>
        {underline
          ? !form.company && <Label htmlFor={`${idPrefix}-company`} className={uLabelCls}>Company / product</Label>
          : <Label htmlFor={`${idPrefix}-company`} className={labelCls}>Company / product</Label>}
        <Input id={`${idPrefix}-company`} type="text" value={form.company} onChange={set('company')} autoComplete="organization" className={fieldCls} />
      </div>
      <fieldset>
        <legend className={underline ? 'mb-4 block text-[15px] font-medium text-[var(--ink)]' : labelCls}>What do you need?</legend>
        <div className="flex flex-wrap gap-3">
          {['Product Design', 'AI Product Design', 'Websites & Brand Design', 'UX Audit', '2-Week UX Diagnostic', 'Other'].map((t) => (
            <label key={t} className={`cursor-pointer rounded-full border px-4 py-2.5 text-sm font-semibold transition-colors ${
              form.type === t
                ? dark ? 'border-[var(--brand-on-dark)] bg-white/10 text-[var(--brand-on-dark)]' : 'border-[var(--brand)] bg-[var(--brand-tint)] text-[var(--brand)]'
                : dark ? 'border-[var(--on-dark-line)] text-[var(--on-dark)] hover:border-[var(--on-dark-dim)]' : 'border-[var(--border-strong)] text-[var(--ink)]'
            }`}>
              <input type="radio" name={`${idPrefix}-project-type`} value={t} checked={form.type === t} onChange={set('type')} className="sr-only" />
              {t}
            </label>
          ))}
        </div>
      </fieldset>
      <div className={wrapCls}>
        <Label htmlFor={`${idPrefix}-budget`} className={underline ? 'mb-4 block text-[15px] font-medium text-[var(--ink)]' : labelCls}>Budget range (optional)</Label>
        <Select value={form.budget} onValueChange={(v) => setForm({ ...form, budget: v })}>
          <SelectTrigger id={`${idPrefix}-budget`} className={`w-full sm:max-w-xs ${underline ? 'rounded-full border-[var(--border-strong)]' : ''}`}>
            <SelectValue placeholder="Prefer not to say" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Prefer not to say">Prefer not to say</SelectItem>
            <SelectItem value="Under $5k">Under $5k</SelectItem>
            <SelectItem value="$5k – $15k">$5k – $15k</SelectItem>
            <SelectItem value="$15k – $40k">$15k – $40k</SelectItem>
            <SelectItem value="$40k+">$40k+</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className={wrapCls}>
        {underline
          ? <Label htmlFor={`${idPrefix}-message`} className={uLabelCls}>What’s not working?</Label>
          : <Label htmlFor={`${idPrefix}-message`} className={labelCls}>What’s not working? *</Label>}
        <Textarea id={`${idPrefix}-message`} rows={5} value={form.message} onChange={set('message')} aria-invalid={!!errors.message} aria-describedby={errors.message ? `${idPrefix}-e-message` : undefined} placeholder={underline ? undefined : 'What are you building, what’s not working about it, and what would success look like?'} className={areaCls} />
        {underline && <span aria-hidden className={uReqCls}>*</span>}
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
      <Button type="submit" size="lg" disabled={sending} aria-disabled={sending} className={underline ? 'rounded-full' : ''}>
        {sending ? 'Sending…' : 'Send the enquiry →'}
      </Button>
    </form>
  )
}
