import { useEffect, useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import { initLenis } from '@/lib/scroll'
import Layout from '@/sections/Layout'
import { Fade } from '@/components/anim'
import { Conversation } from '@/components/banners'
import { CONTACT_EMAIL, DISPLAY_EMAIL, FORM_ENDPOINTS, mailto } from '@/lib/site'

const projectTypes = [
  'Product design',
  'Product redesign',
  'Website / Digital',
  'Brand',
  'AI feature',
  'Other',
]

const timelines = [
  'ASAP',
  '1–2 months',
  '2–4 months',
  'Flexible',
]

const budgetRanges = [
  'Under $5k',
  '$5k – $15k',
  '$15k – $40k',
  '$40k+',
  'Not sure yet',
]

interface FormState {
  name: string
  email: string
  company: string
  projectType: string
  timeline: string
  budget: string
  message: string
}

const initial: FormState = {
  name: '',
  email: '',
  company: '',
  projectType: '',
  timeline: '',
  budget: '',
  message: '',
}

const inputCls =
  'w-full rounded-xl border border-[var(--line)] bg-white px-4 py-3.5 text-[15px] font-normal text-[var(--ink)] placeholder:text-[var(--paper-faint)] transition-colors focus:border-[var(--brand)] focus:outline-none'
const labelCls = 'mb-2 block text-sm font-bold text-[var(--ink)]'
const errCls = 'mt-2 flex items-center gap-2 text-[13px] font-semibold text-[var(--error)]'

/** Let's Talk — a simple, premium contact experience (brief §35). */
export default function ContactPage() {
  const [form, setForm] = useState<FormState>(initial)
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({})
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)
  const [sendError, setSendError] = useState(false)
  const [honey, setHoney] = useState('') // spam trap — invisible to humans

  useEffect(() => {
    initLenis()
  }, [])

  const set = (k: keyof FormState, v: string) => {
    setForm((f) => ({ ...f, [k]: v }))
    setErrors((e) => ({ ...e, [k]: undefined }))
  }

  const submit = async (ev: FormEvent) => {
    ev.preventDefault()
    const next: Partial<Record<keyof FormState, string>> = {}
    if (!form.name.trim()) next.name = 'Please tell us your name.'
    if (!form.email.trim()) next.email = 'An email address is needed to reply.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      next.email = 'That email address doesn’t look right — please check it.'
    if (!form.message.trim()) next.message = 'A sentence or two about the project is enough.'
    setErrors(next)
    if (Object.keys(next).length > 0) return

    const lines = [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      form.company && `Company: ${form.company}`,
      form.projectType && `Looking for: ${form.projectType}`,
      form.timeline && `Timeline: ${form.timeline}`,
      form.budget && `Budget / scope: ${form.budget}`,
      '',
      `Message:\n${form.message}`,
    ]
      .filter((l) => l !== '' && l != null)
      .join('\n')

    // Spam trap filled -> silently pretend success, send nothing.
    if (honey) {
      setSent(true)
      return
    }

    // Direct delivery when endpoints are configured; otherwise fall back
    // to opening the visitor's email app with everything pre-filled.
    // Sends to every configured recipient; succeeds if at least one accepts.
    if (FORM_ENDPOINTS.length > 0) {
      setSending(true)
      setSendError(false)
      try {
        const payload = {
          name: form.name,
          email: form.email,
          company: form.company,
          projectType: form.projectType,
          timeline: form.timeline,
          budget: form.budget,
          message: form.message,
          _subject: `Project enquiry — ${form.name}`,
          _template: 'box',
          _captcha: 'false',
          _replyto: form.email,
        }
        const results = await Promise.allSettled(
          FORM_ENDPOINTS.map((ep) =>
            fetch(ep, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
              body: JSON.stringify(payload),
            }).then((r) => {
              if (!r.ok) throw new Error(`HTTP ${r.status}`)
            })
          )
        )
        if (results.every((r) => r.status === 'rejected')) throw new Error('all endpoints failed')
        setSent(true)
      } catch {
        setSendError(true)
      } finally {
        setSending(false)
      }
      return
    }

    const href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      `Project enquiry — ${form.name}`
    )}&body=${encodeURIComponent(lines)}`
    window.location.href = href
    setSent(true)
  }

  return (
    <Layout>
      <section className="px-5 pb-16 pt-16 md:px-12 md:pb-24 md:pt-20">
        <div className="mx-auto max-w-[1400px]">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
            {/* left — intro */}
            <Fade className="lg:col-span-5">
              <p className="rail-label">Contact</p>
              <h1 className="display-page mt-10">
                Have a product that <span className="accent-text">needs work?</span>
              </h1>
              <p className="mt-8 max-w-md text-base font-normal !leading-relaxed text-[var(--paper-dim)] md:text-lg">
                Tell us what you're building, changing or trying to make
                clearer. You'll hear back personally — from Priyankar, not a
                sales script — usually within a couple of working days.
              </p>

              <Fade delay={0.05} className="mt-10 max-w-md">
                <Conversation />
              </Fade>

              <div className="mt-12 space-y-6">
                <div className="border-t border-[var(--line)] pt-6">
                  <p className="eyebrow text-[var(--paper-faint)]">Email</p>
                  <a
                    href={mailto('Project enquiry')}
                    className="mt-2 inline-block text-lg font-bold text-[var(--ink)] underline-offset-4 transition-colors hover:text-[var(--ink)] hover:underline"
                  >
                    {DISPLAY_EMAIL}
                  </a>
                </div>
                <div className="border-t border-[var(--line)] pt-6">
                  <p className="eyebrow text-[var(--paper-faint)]">Recent work</p>
                  <ul className="mt-3 space-y-3 text-sm font-normal !leading-relaxed">
                    <li>
                      <Link to="/work/dawnpulse" className="font-bold text-[var(--ink)] underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:text-[var(--brand)]">
                        DawnPulse
                      </Link>{' '}
                      <span className="text-[var(--paper-dim)]">— from dashboard fatigue to a 60-second daily briefing.</span>
                    </li>
                    <li>
                      <Link to="/work/framework-first" className="font-bold text-[var(--ink)] underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:text-[var(--brand)]">
                        Framework First
                      </Link>{' '}
                      <span className="text-[var(--paper-dim)]">— 30 courses restructured into a four-stage learning system.</span>
                    </li>
                  </ul>
                </div>
                <div className="border-t border-[var(--line)] pt-6">
                  <p className="eyebrow text-[var(--paper-faint)]">Prefer to look first?</p>
                  <p className="mt-2 text-sm font-normal !leading-relaxed text-[var(--paper-dim)]">
                    The{' '}
                    <Link to="/work" className="font-semibold text-[var(--ink)] underline underline-offset-4">
                      work
                    </Link>{' '}
                    and{' '}
                    <Link to="/approach" className="font-semibold text-[var(--ink)] underline underline-offset-4">
                      approach
                    </Link>{' '}
                    pages show exactly how engagements run.
                  </p>
                </div>
              </div>
            </Fade>

            {/* right — form */}
            <Fade delay={0.1} className="lg:col-span-7">
              <form
                onSubmit={submit}
                noValidate
                className="relative rounded-2xl border border-[var(--line)] bg-white p-6 md:p-10"
                aria-label="Contact the studio"
              >
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="f-name" className={labelCls}>
                      Name <span className="accent-text" aria-hidden>*</span>
                    </label>
                    <input
                      id="f-name"
                      type="text"
                      autoComplete="name"
                      className={inputCls}
                      value={form.name}
                      onChange={(e) => set('name', e.target.value)}
                      aria-required="true"
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? 'e-name' : undefined}
                    />
                    {errors.name && (
                      <p id="e-name" role="alert" className={errCls}>
                        <span aria-hidden>⚠</span> {errors.name}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="f-email" className={labelCls}>
                      Email <span className="accent-text" aria-hidden>*</span>
                    </label>
                    <input
                      id="f-email"
                      type="email"
                      autoComplete="email"
                      className={inputCls}
                      value={form.email}
                      onChange={(e) => set('email', e.target.value)}
                      aria-required="true"
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? 'e-email' : undefined}
                    />
                    {errors.email && (
                      <p id="e-email" role="alert" className={errCls}>
                        <span aria-hidden>⚠</span> {errors.email}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="f-company" className={labelCls}>Company{' '}
                      <span className="text-xs font-medium text-[var(--paper-faint)]">(optional)</span></label>
                    <input
                      id="f-company"
                      type="text"
                      autoComplete="organization"
                      className={inputCls}
                      value={form.company}
                      onChange={(e) => set('company', e.target.value)}
                    />
                  </div>
                  {/* project type — radio chips */}
                  <fieldset className="sm:col-span-2">
                    <legend className={labelCls}>What are you looking for?</legend>
                    <div className="flex flex-wrap gap-2">
                      {projectTypes.map((t) => {
                        const active = form.projectType === t
                        return (
                          <label
                            key={t}
                            className={`cursor-pointer rounded-full border px-4 py-2.5 text-[13px] font-semibold transition-colors ${
                              active
                                ? 'border-[var(--brand)] bg-[var(--brand)] text-white'
                                : 'border-[var(--line)] bg-white text-[var(--ink)] hover:border-[var(--brand)] hover:text-[var(--brand)]'
                            }`}
                          >
                            <input
                              type="radio"
                              name="project-type"
                              value={t}
                              checked={active}
                              onChange={(e) => set('projectType', e.target.value)}
                              className="sr-only"
                            />
                            {t}
                          </label>
                        )
                      })}
                    </div>
                  </fieldset>

                  {/* timeline — optional radio chips */}
                  <fieldset className="sm:col-span-2">
                    <legend className={labelCls}>
                      Timeline <span className="font-normal text-[var(--paper-faint)]">(optional)</span>
                    </legend>
                    <div className="flex flex-wrap gap-2">
                      {timelines.map((t) => {
                        const active = form.timeline === t
                        return (
                          <label
                            key={t}
                            className={`cursor-pointer rounded-full border px-4 py-2.5 text-[13px] font-semibold transition-colors ${
                              active
                                ? 'border-[var(--brand)] bg-[var(--brand)] text-white'
                                : 'border-[var(--line)] bg-white text-[var(--ink)] hover:border-[var(--brand)] hover:text-[var(--brand)]'
                            }`}
                          >
                            <input
                              type="radio"
                              name="timeline"
                              value={t}
                              checked={active}
                              onChange={(e) => set('timeline', e.target.value)}
                              className="sr-only"
                            />
                            {t}
                          </label>
                        )
                      })}
                    </div>
                  </fieldset>

                  {/* budget / scope — optional radio chips */}
                  <fieldset className="sm:col-span-2">
                    <legend className={labelCls}>
                      Budget / scope <span className="font-normal text-[var(--paper-faint)]">(optional — a rough range is fine)</span>
                    </legend>
                    <div className="flex flex-wrap gap-2">
                      {budgetRanges.map((b) => {
                        const active = form.budget === b
                        return (
                          <label
                            key={b}
                            className={`cursor-pointer rounded-full border px-4 py-2.5 text-[13px] font-semibold transition-colors ${
                              active
                                ? 'border-[var(--brand)] bg-[var(--brand)] text-white'
                                : 'border-[var(--line)] bg-white text-[var(--ink)] hover:border-[var(--brand)] hover:text-[var(--brand)]'
                            }`}
                          >
                            <input
                              type="radio"
                              name="budget-range"
                              value={b}
                              checked={active}
                              onChange={(e) => set('budget', e.target.value)}
                              className="sr-only"
                            />
                            {b}
                          </label>
                        )
                      })}
                    </div>
                  </fieldset>

                  <div className="sm:col-span-2">
                    <label htmlFor="f-message" className={labelCls}>
                      Message <span className="accent-text" aria-hidden>*</span>
                    </label>
                    <textarea
                      id="f-message"
                      rows={6}
                      className={inputCls}
                      placeholder="What are you building, and what problem are you trying to solve? A few honest sentences are enough."
                      value={form.message}
                      onChange={(e) => set('message', e.target.value)}
                      aria-required="true"
                      aria-invalid={!!errors.message}
                      aria-describedby={errors.message ? 'e-message' : undefined}
                    />
                    {errors.message && (
                      <p id="e-message" role="alert" className={errCls}>
                        <span aria-hidden>⚠</span> {errors.message}
                      </p>
                    )}
                  </div>
                </div>

                {/* honeypot — hidden from humans and assistive tech */}
                <div aria-hidden="true" className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
                  <label htmlFor="f-nickname">Nickname</label>
                  <input
                    id="f-nickname"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honey}
                    onChange={(e) => setHoney(e.target.value)}
                  />
                </div>

                <p className="mt-8 border-t border-[var(--line)] pt-5 text-[12.5px] font-medium !leading-relaxed text-[var(--paper-dim)]">
                  <span className="font-bold text-[var(--ink)]">What happens next:</span>{' '}
                  a short personal reply within a couple of working days — then a
                  30-minute call if it sounds like a fit. No deck, no pitch.
                </p>

                <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    disabled={sending}
                    className="btn-pill shrink-0 justify-center whitespace-nowrap disabled:cursor-wait disabled:opacity-70"
                  >
                    {sending ? 'Sending…' : "Let's Talk"} <span aria-hidden>→</span>
                  </button>
                  <p className="text-[12px] font-normal !leading-relaxed text-[var(--paper-faint)]">
                    {FORM_ENDPOINTS.length > 0
                      ? 'Sent directly to the studio — your details go nowhere else.'
                      : 'Opens your email app with everything pre-filled — your details go nowhere else.'}
                  </p>
                </div>
                {sendError && (
                  <p
                    role="alert"
                    className="mt-5 border border-[var(--error)] px-4 py-3 text-sm font-semibold text-[var(--error)]"
                  >
                    Something went wrong sending the enquiry. Please email{' '}
                    {DISPLAY_EMAIL} directly — apologies for the friction.
                  </p>
                )}
                {sent && (
                  <p
                    role="status"
                    className="mt-5 border border-[var(--border-strong)] px-4 py-3 text-sm font-semibold text-[var(--ink)]"
                  >
                    {FORM_ENDPOINTS.length > 0
                      ? `Enquiry sent — thank you. You'll hear back personally, usually within a couple of working days.`
                      : `Your email app should now be open with the enquiry ready to send. If it didn't open, email ${DISPLAY_EMAIL} directly.`}
                  </p>
                )}
              </form>
            </Fade>
          </div>
        </div>
      </section>
    </Layout>
  )
}
