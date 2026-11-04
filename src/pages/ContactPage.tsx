import { useState, type FormEvent } from 'react'
import Layout from '@/sections/Layout'
import { CONTACT_EMAIL, FORM_ENDPOINTS } from '@/lib/site'
import { Link } from 'react-router'
import { Reveal } from '@/components/Reveal'
import MeshBackground from '@/components/MeshBackground'
import PageBanner from '@/components/PageBanner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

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

const labelCls = 'mb-2 block text-[13px] font-semibold uppercase tracking-[0.08em] text-[var(--ink)]'
const errCls = 'mt-1.5 text-sm font-semibold text-[var(--danger)]'

/** Contact — the enquiry form. Accessible, validated, delivered by email. */
export default function ContactPage() {
  const [form, setForm] = useState<FormState>(initial)
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({})
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)
  const [sendError, setSendError] = useState(false)
  const [honey, setHoney] = useState('')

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

  return (
    <Layout>
      <section className="relative overflow-hidden px-5 text-[var(--on-dark)] md:px-10">
        <MeshBackground />
        <PageBanner name="contact" />
        <div className="relative mx-auto max-w-[1360px] pb-12 pt-14 md:pb-16 md:pt-20">
          <Reveal>
            <p className="t-meta text-[var(--on-dark-dim)]">
              <span className="text-[var(--brand-on-dark)]">Contact</span>
            </p>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="t-page mt-5 max-w-3xl">Tell me what you’re working on.</h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="t-lede mt-6 max-w-2xl text-[var(--on-dark-dim)]">
              Share your goals, challenges and what you need help with. Start a conversation about
              your project — you’ll hear back personally, usually within one working day.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="px-5 py-14 md:px-10 md:py-20" aria-labelledby="contact-form-heading">
        <h2 id="contact-form-heading" className="sr-only">Project enquiry</h2>
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-7">
            {sent ? (
              <Reveal className="rounded-[var(--r-xl)] border border-[var(--border)] bg-[var(--surface)] p-8 md:p-10">
                <h2 className="t-sub text-[var(--ink)]">Message received.</h2>
                <p className="mt-3 text-base text-[var(--text-secondary)]">
                  Thanks, {form.name.split(' ')[0]}. If it’s urgent, write directly to{' '}
                  <a href={`mailto:${CONTACT_EMAIL}`} className="u-link font-semibold text-[var(--brand)]">{CONTACT_EMAIL}</a>.
                </p>
              </Reveal>
            ) : (
              <Reveal>
                <form onSubmit={submit} noValidate className="space-y-7">
                  <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
                    <div>
                      <Label htmlFor="f-name" className={labelCls}>Name *</Label>
                      <Input id="f-name" type="text" value={form.name} onChange={set('name')} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'e-name' : undefined} autoComplete="name" />
                      {errors.name && <p id="e-name" role="alert" className={errCls}>{errors.name}</p>}
                    </div>
                    <div>
                      <Label htmlFor="f-email" className={labelCls}>Email *</Label>
                      <Input id="f-email" type="email" value={form.email} onChange={set('email')} aria-invalid={!!errors.email} aria-describedby={errors.email ? 'e-email' : undefined} autoComplete="email" />
                      {errors.email && <p id="e-email" role="alert" className={errCls}>{errors.email}</p>}
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="f-company" className={labelCls}>Company / product</Label>
                    <Input id="f-company" type="text" value={form.company} onChange={set('company')} autoComplete="organization" />
                  </div>
                  <fieldset>
                    <legend className={labelCls}>What do you need?</legend>
                    <div className="flex flex-wrap gap-3">
                      {['Product Design', 'AI Product Design', 'Websites & Brand Design', 'UX Audit', '2-Week UX Diagnostic', 'Other'].map((t) => (
                        <label key={t} className={`cursor-pointer rounded-[var(--r-md)] border px-4 py-2.5 text-sm font-semibold transition-colors ${form.type === t ? 'border-[var(--brand)] bg-[var(--brand-tint)] text-[var(--brand)]' : 'border-[var(--border-strong)] text-[var(--ink)]'}`}>
                          <input type="radio" name="project-type" value={t} checked={form.type === t} onChange={set('type')} className="sr-only" />
                          {t}
                        </label>
                      ))}
                    </div>
                  </fieldset>
                  <div>
                    <Label htmlFor="f-budget" className={labelCls}>Budget range (optional)</Label>
                    <Select value={form.budget} onValueChange={(v) => setForm({ ...form, budget: v })}>
                      <SelectTrigger id="f-budget" className="w-full sm:max-w-xs">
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
                  <div>
                    <Label htmlFor="f-message" className={labelCls}>What’s not working? *</Label>
                    <Textarea id="f-message" rows={5} value={form.message} onChange={set('message')} aria-invalid={!!errors.message} aria-describedby={errors.message ? 'e-message' : undefined} placeholder="What are you building, what’s not working about it, and what would success look like?" />
                    {errors.message && <p id="e-message" role="alert" className={errCls}>{errors.message}</p>}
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
                    {sending ? 'Sending…' : 'Send the enquiry →'}
                  </Button>
                </form>
              </Reveal>
            )}
          </div>
          <aside className="md:col-span-5" aria-label="Direct contact and next steps">
            <Reveal delay={60}>
              <Card className="border-[var(--brand)]">
                <CardHeader>
                  <CardTitle className="t-meta text-[var(--brand)]">Start here</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-base font-semibold leading-snug text-[var(--ink)]">
                    The 2-Week UX Diagnostic
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    Not sure where to begin? A fixed-scope diagnostic of your key workflows —
                    findings, prioritised fixes and a roadmap in two weeks. The clearest first step.
                  </p>
                  <Link to="/services/ux-diagnostic" className="u-link mt-4 inline-block text-sm font-semibold text-[var(--brand)]">
                    See how it works →
                  </Link>
                </CardContent>
              </Card>
            </Reveal>
            <Reveal delay={100}>
              <Card className="mt-6">
                <CardHeader>
                  <CardTitle className="t-meta text-[var(--text-secondary)]">Prefer email?</CardTitle>
                </CardHeader>
                <CardContent>
                  <a href={`mailto:${CONTACT_EMAIL}`} className="u-link inline-block text-base font-semibold text-[var(--brand)]">
                    {CONTACT_EMAIL}
                  </a>
                  <h3 className="t-meta mt-8 text-[var(--text-secondary)]">What happens next</h3>
                  <ol className="mt-3 space-y-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    <li>You describe the problem.</li>
                    <li>You get an honest read on fit, within one working day.</li>
                    <li>If it fits, a written scope with deliverables, timeline and commercials — before anything starts.</li>
                  </ol>
                </CardContent>
              </Card>
            </Reveal>
          </aside>
        </div>
      </section>
    </Layout>
  )
}
