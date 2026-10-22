import { useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import Layout from '@/sections/Layout'
import { CONTACT_EMAIL, FORM_ENDPOINTS } from '@/lib/site'
import { Reveal } from '@/components/Reveal'
import MeshBackground from '@/components/MeshBackground'

interface FormState {
  name: string
  email: string
  url: string
  goal: string
  context: string
}

const initial: FormState = { name: '', email: '', url: '', goal: '', context: '' }

const fieldCls =
  'w-full border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-3 text-base text-[var(--ink)] placeholder:text-[var(--text-muted)] focus:border-[var(--brand)] focus:outline-none'
const labelCls = 'mb-2 block text-[13px] font-semibold uppercase tracking-[0.08em] text-[var(--ink)]'
const errCls = 'mt-1.5 text-sm font-semibold text-[#c81e1e]'

/** A normalised URL is a domain or a full address — no spaces, has a dot. */
const validUrl = (s: string) => /^(https?:\/\/)?[^\s]+\.[^\s]{2,}(\/\S*)?$/.test(s.trim())

/** Free website audit — one page, one problem, done personally. Not automated. */
export default function AuditPage() {
  const [form, setForm] = useState<FormState>(initial)
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({})
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)
  const [sendError, setSendError] = useState(false)
  const [honey, setHoney] = useState('')

  const set =
    (k: keyof FormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm({ ...form, [k]: e.target.value })

  const validate = () => {
    const e: Partial<Record<keyof FormState, string>> = {}
    if (!form.name.trim()) e.name = 'Your name, please.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'A valid email address, please.'
    if (!validUrl(form.url)) e.url = 'The address of the page you want audited, please.'
    if (!form.goal.trim()) e.goal = 'One sentence is enough — what should this page get a visitor to do?'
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
      const payload = { ...form, _subject: `Free audit request — ${form.url}` }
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
      <section className="relative px-5 text-[var(--on-dark)] md:px-10">
        <MeshBackground />
        <div className="relative mx-auto max-w-[1440px] pb-14 pt-16 md:pb-20 md:pt-24">
          <Reveal>
            <p className="t-meta text-[var(--on-dark-dim)]">
              <span className="text-[var(--brand-on-dark)]">Free website audit</span>
            </p>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="t-page mt-5 max-w-3xl">One page. One problem. Read by a person.</h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="t-lede mt-6 max-w-2xl text-[var(--on-dark-dim)]">
              Send me a page from your site and the one thing it’s supposed to achieve. I read it myself —
              the way a real visitor would — and send the one-page audit to your email: the single problem
              that’s most in the way, and what to do about it. No automated report, no sales pitch buried
              inside it. Leave a work email and the audit lands in your inbox, not on a landing page.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="px-5 py-14 md:px-10 md:py-20" aria-labelledby="audit-method-heading">
        <div className="mx-auto grid max-w-[1440px] gap-14 md:grid-cols-5 md:gap-10">
          <div className="md:col-span-2">
            <Reveal>
              <h2 id="audit-method-heading" className="t-sub">What the audit looks at.</h2>
            </Reveal>
            <Reveal delay={80}>
              <ul className="mt-8 space-y-6">
                {[
                  ['The objective first', 'Every judgement is made against the goal you give the page — not design taste.'],
                  ['Trust and ask, in order', 'Where the page asks for commitment before it has earned it — the most common conversion break.'],
                  ['What a sceptical visitor sees', 'The walk-through is done as your least patient reader, not as a designer.'],
                  ['One problem, properly', 'Not a checklist. The single finding that matters most, with the fixes in order of effort.'],
                ].map(([t, d]) => (
                  <li key={t} className="border-l-2 border-[var(--brand)] pl-5">
                    <p className="text-base font-bold text-[var(--ink)]">{t}</p>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-[var(--text-muted)]">{d}</p>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={120}>
              <p className="mt-10 text-[15px] leading-relaxed text-[var(--text-muted)]">
                What it can’t do: see your analytics, your drop-off numbers, or what your sales calls
                surface. An outside-in audit ends at your data — and I’ll say so where it does.
              </p>
              <div className="mt-8 border border-[var(--border-strong)] bg-[var(--surface)] p-6">
                <h3 className="text-base font-bold text-[var(--ink)]">If the audit earns the work.</h3>
                <ul className="mt-4 space-y-3 text-[15px] leading-relaxed text-[var(--text-muted)]">
                  {[
                    'One senior designer, end to end — the person who wrote your audit is the person who fixes it. No handoff, no telephone game.',
                    'Design through development — the fix ships as a working page, not a PDF of recommendations your team has to interpret.',
                    'You own the reasoning — every change comes with the “why” your team can defend internally long after the engagement.',
                  ].map((line) => (
                    <li key={line} className="flex gap-3">
                      <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--brand)]" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-[15px] leading-relaxed text-[var(--text-muted)]">
                  Rather talk it through first?{' '}
                  <Link to="/contact" className="u-link font-semibold text-[var(--brand)]">
                    Send an enquiry
                  </Link>
                  .
                </p>
              </div>
            </Reveal>
          </div>

          <div className="md:col-span-3">
            <Reveal delay={60}>
              {sent ? (
                <div className="border border-[var(--border-strong)] bg-[var(--surface)] p-8 md:p-10" role="status">
                  <h2 className="t-sub">Request received.</h2>
                  <p className="mt-4 text-base leading-relaxed text-[var(--text-muted)]">
                    Thanks, {form.name.split(' ')[0]}. I’ll read the page myself and reply to{' '}
                    <span className="font-semibold text-[var(--ink)]">{form.email}</span> personally. If
                    it’s urgent, write directly to{' '}
                    <a href={`mailto:${CONTACT_EMAIL}`} className="u-link font-semibold text-[var(--brand)]">
                      {CONTACT_EMAIL}
                    </a>
                    .
                  </p>
                </div>
              ) : (
                <form onSubmit={submit} noValidate className="space-y-7" aria-label="Free website audit request">
                  <div className="grid gap-7 md:grid-cols-2">
                    <div>
                      <label htmlFor="a-name" className={labelCls}>Name</label>
                      <input id="a-name" type="text" className={fieldCls} value={form.name} onChange={set('name')} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'a-e-name' : undefined} autoComplete="name" />
                      {errors.name && <p id="a-e-name" className={errCls}>{errors.name}</p>}
                    </div>
                    <div>
                      <label htmlFor="a-email" className={labelCls}>Work email — where the audit is sent</label>
                      <input id="a-email" type="email" className={fieldCls} value={form.email} onChange={set('email')} aria-invalid={!!errors.email} aria-describedby={errors.email ? 'a-e-email' : 'a-hint-email'} autoComplete="email" />
                      <p id="a-hint-email" className="mt-1.5 text-sm text-[var(--text-muted)]">Required — the audit is delivered to this inbox, personally written.</p>
                      {errors.email && <p id="a-e-email" className={errCls}>{errors.email}</p>}
                    </div>
                  </div>
                  <div>
                    <label htmlFor="a-url" className={labelCls}>Page to audit</label>
                    <input id="a-url" type="text" inputMode="url" className={fieldCls} value={form.url} onChange={set('url')} aria-invalid={!!errors.url} aria-describedby={errors.url ? 'a-e-url' : undefined} placeholder="yoursite.com/pricing" autoComplete="url" />
                    {errors.url && <p id="a-e-url" className={errCls}>{errors.url}</p>}
                  </div>
                  <div>
                    <label htmlFor="a-goal" className={labelCls}>The one thing this page should achieve</label>
                    <input id="a-goal" type="text" className={fieldCls} value={form.goal} onChange={set('goal')} aria-invalid={!!errors.goal} aria-describedby={errors.goal ? 'a-e-goal' : undefined} placeholder="Get a fit visitor to book a demo." />
                    {errors.goal && <p id="a-e-goal" className={errCls}>{errors.goal}</p>}
                  </div>
                  <div>
                    <label htmlFor="a-context" className={labelCls}>
                      Anything else worth knowing <span className="font-normal normal-case text-[var(--text-muted)]">(optional)</span>
                    </label>
                    <textarea id="a-context" rows={4} className={fieldCls} value={form.context} onChange={set('context')} placeholder="Who the page is for, what you’ve already tried, where you suspect the problem is." />
                  </div>
                  <input type="text" name="company_website" value={honey} onChange={(e) => setHoney(e.target.value)} className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
                  {sendError && (
                    <p className={errCls} role="alert">
                      Something went wrong sending that. Please email{' '}
                      <a href={`mailto:${CONTACT_EMAIL}?subject=Free%20audit%20request`} className="underline">
                        {CONTACT_EMAIL}
                      </a>{' '}
                      instead.
                    </p>
                  )}
                  <button type="submit" className="btn" disabled={sending} aria-disabled={sending}>
                    {sending ? 'Sending…' : 'Request the free audit →'}
                  </button>
                </form>
              )}
            </Reveal>
          </div>
        </div>
      </section>
    </Layout>
  )
}
