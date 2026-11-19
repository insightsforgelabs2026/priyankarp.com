import { useRef, useState, type FormEvent } from 'react'
import { CONTACT_EMAIL, FORM_ENDPOINTS } from '@/lib/site'
import { track } from '@/lib/analytics'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

interface FormState {
  name: string
  email: string
  company: string
  phone: string
  service: string
  budget: string
  timeline: string
  message: string
}

const initial: FormState = { name: '', email: '', company: '', phone: '', service: '', budget: '', timeline: '', message: '' }

/** The five services from src/data/services.ts, the fixed-scope entry point,
 *  and an honest "not sure" option. */
const SERVICE_OPTIONS = [
  'Product Strategy',
  'SaaS & Enterprise UX',
  'AI Product Design',
  'Design Systems',
  'UX Optimisation',
  'Two-week UX diagnostic',
  'Not sure yet',
]

const BUDGET_OPTIONS = ['Under $5k', '$5k to $15k', '$15k to $50k', 'Above $50k', 'Prefer to discuss']

const TIMELINE_OPTIONS = ['As soon as possible', 'Within 1 to 3 months', 'Exploring options']

/**
 * EnquiryForm — the shared project-enquiry form, used on /contact and the
 * homepage Next Step section. Required: Name, Business Email, Company Name,
 * Service requirement, Project details. Optional: Phone, Budget,
 * Timeline. Honeypot spam protection, loading/success/error states and
 * FormSubmit delivery are unchanged; every field joins the payload.
 */
export default function EnquiryForm({ dark = false, idPrefix = 'f' }: { dark?: boolean; idPrefix?: string }) {
  const [form, setForm] = useState<FormState>(initial)
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({})
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)
  const [sendError, setSendError] = useState(false)
  const [honey, setHoney] = useState('')
  const startedRef = useRef(false)

  const labelCls = `mb-2 block text-[12px] font-semibold uppercase tracking-[0.08em] ${dark ? 'text-[rgba(255,255,255,0.6)]' : 'text-[var(--brand-text)]'}`
  const errCls = `mt-1.5 text-sm font-semibold ${dark ? 'text-[var(--danger-on-dark)]' : 'text-[var(--danger)]'}`

  const set = (k: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [k]: e.target.value })

  const setSelect = (k: keyof FormState) => (v: string) => setForm({ ...form, [k]: v })

  /** Form start: first focus of any field, once per page view. */
  const onFirstFocus = () => {
    if (!startedRef.current) {
      startedRef.current = true
      track('Form start')
    }
  }

  const validate = () => {
    const e: Partial<Record<keyof FormState, string>> = {}
    if (!form.name.trim()) e.name = 'Your name, please.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'A valid business email address, please.'
    if (!form.company.trim()) e.company = 'Your company name, please.'
    if (form.phone.trim() && !/^[+()\-.\s\d]{7,18}$/.test(form.phone.trim()))
      e.phone = 'A valid phone number, please. Digits, spaces and + only.'
    if (!form.service) e.service = 'Pick the closest service, or "Not sure yet".'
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
        companyName: form.company,
        phone: form.phone,
        serviceRequirement: form.service,
        budget: form.budget,
        timeline: form.timeline,
        message: form.message,
        _subject: `Project enquiry from ${form.name}`,
      }
      // Resolve success on the first endpoint that accepts — a slow secondary
      // endpoint must never leave the visitor stuck on "Sending…".
      // A 15s ceiling races the endpoints so a hung endpoint falls through
      // to the error state with the email fallback.
      const timeout = new Promise<never>((_, reject) => setTimeout(() => reject(new Error('timeout')), 15000))
      await Promise.race([
        Promise.any(
          FORM_ENDPOINTS.map((ep) =>
            fetch(ep, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
              body: JSON.stringify(payload),
            }).then((r) => (r.ok ? r : Promise.reject(r.status))),
          ),
        ),
        timeout,
      ])
      setSent(true)
      track('Form submit')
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
          Thanks, {form.name.split(' ')[0]}. I will read it and reply personally. If the project looks like a fit,
          the next step is a short call, then a written scope before anything starts. Prefer email? Write directly to{' '}
          <a href={`mailto:${CONTACT_EMAIL}`} className={`u-link font-semibold ${dark ? 'text-[var(--brand-on-dark)]' : 'text-[var(--brand-text)]'}`}>{CONTACT_EMAIL}</a>.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={submit} noValidate onFocusCapture={onFirstFocus} className={`space-y-7 ${dark ? 'enquiry-dark' : ''}`}>
      <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
        <div>
          <Label htmlFor={`${idPrefix}-name`} className={labelCls}>Name *</Label>
          <Input name="name" id={`${idPrefix}-name`} type="text" value={form.name} onChange={set('name')} aria-invalid={!!errors.name} aria-describedby={errors.name ? `${idPrefix}-e-name` : undefined} autoComplete="name" />
          {errors.name && <p id={`${idPrefix}-e-name`} role="alert" className={errCls}>{errors.name}</p>}
        </div>
        <div>
          <Label htmlFor={`${idPrefix}-email`} className={labelCls}>Business Email *</Label>
          <Input name="email" id={`${idPrefix}-email`} type="email" value={form.email} onChange={set('email')} aria-invalid={!!errors.email} aria-describedby={errors.email ? `${idPrefix}-e-email` : undefined} autoComplete="email" />
          {errors.email && <p id={`${idPrefix}-e-email`} role="alert" className={errCls}>{errors.email}</p>}
        </div>
      </div>
      <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
        <div>
          <Label htmlFor={`${idPrefix}-company`} className={labelCls}>Company Name *</Label>
          <Input name="company" id={`${idPrefix}-company`} type="text" value={form.company} onChange={set('company')} aria-invalid={!!errors.company} aria-describedby={errors.company ? `${idPrefix}-e-company` : undefined} autoComplete="organization" />
          {errors.company && <p id={`${idPrefix}-e-company`} role="alert" className={errCls}>{errors.company}</p>}
        </div>
        <div>
          <Label htmlFor={`${idPrefix}-phone`} className={labelCls}>Phone (optional)</Label>
          <Input name="phone" id={`${idPrefix}-phone`} type="tel" value={form.phone} onChange={set('phone')} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? `${idPrefix}-e-phone` : undefined} autoComplete="tel" />
          {errors.phone && <p id={`${idPrefix}-e-phone`} role="alert" className={errCls}>{errors.phone}</p>}
        </div>
      </div>
      <div>
        <Label htmlFor={`${idPrefix}-service`} className={labelCls}>What do you need help with? *</Label>
        <Select value={form.service} onValueChange={setSelect('service')}>
          <SelectTrigger id={`${idPrefix}-service`} aria-invalid={!!errors.service} aria-describedby={errors.service ? `${idPrefix}-e-service` : undefined}>
            <SelectValue placeholder="Pick a service, or Not sure yet" />
          </SelectTrigger>
          <SelectContent>
            {SERVICE_OPTIONS.map((o) => (
              <SelectItem key={o} value={o}>{o}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.service && <p id={`${idPrefix}-e-service`} role="alert" className={errCls}>{errors.service}</p>}
      </div>
      <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
        <div>
          <Label htmlFor={`${idPrefix}-budget`} className={labelCls}>Budget (optional)</Label>
          <Select value={form.budget} onValueChange={setSelect('budget')}>
            <SelectTrigger id={`${idPrefix}-budget`}>
              <SelectValue placeholder="A rough range is fine" />
            </SelectTrigger>
            <SelectContent>
              {BUDGET_OPTIONS.map((o) => (
                <SelectItem key={o} value={o}>{o}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor={`${idPrefix}-timeline`} className={labelCls}>Timeline (optional)</Label>
          <Select value={form.timeline} onValueChange={setSelect('timeline')}>
            <SelectTrigger id={`${idPrefix}-timeline`}>
              <SelectValue placeholder="When do you want to start?" />
            </SelectTrigger>
            <SelectContent>
              {TIMELINE_OPTIONS.map((o) => (
                <SelectItem key={o} value={o}>{o}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
      <div>
        <Label htmlFor={`${idPrefix}-message`} className={labelCls}>Project Details *</Label>
        <p className={`mb-2 text-sm ${dark ? 'text-[var(--on-dark-dim)]' : 'text-[var(--text-secondary)]'}`}>
          Two sentences is enough. It lets me reply with something useful rather than a list of questions.
        </p>
        <Textarea name="message" id={`${idPrefix}-message`} rows={5} value={form.message} onChange={set('message')} aria-invalid={!!errors.message} aria-describedby={errors.message ? `${idPrefix}-e-message` : undefined} placeholder="What are you building, what’s not working about it, and what would success look like?" />
        {errors.message && <p id={`${idPrefix}-e-message`} role="alert" className={errCls}>{errors.message}</p>}
      </div>
      {/* spam trap — invisible to humans */}
      <input type="text" name="_honey" value={honey} onChange={(e) => setHoney(e.target.value)} className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      {sendError && (
        <p role="alert" className="rounded-md border border-[var(--danger)] bg-[var(--surface)] p-4 text-sm font-semibold text-[var(--danger)]">
          The message couldn’t be sent. Please email{' '}
          <a href={`mailto:${CONTACT_EMAIL}`} className="underline">{CONTACT_EMAIL}</a> directly.
        </p>
      )}
      <Button type="submit" size="lg" disabled={sending} aria-disabled={sending}>
        {sending ? 'Sending…' : 'Send inquiry'}
      </Button>
    </form>
  )
}
