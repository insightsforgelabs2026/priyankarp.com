import { useEffect, useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import { initLenis } from '@/lib/scroll'
import Layout from '@/sections/Layout'
import GradientPlanes from '@/sections/GradientPlanes'
import { Fade } from '@/components/anim'
import { CONTACT_EMAIL, DISPLAY_EMAIL, FORM_ENDPOINT, mailto } from '@/lib/site'

const projectTypes = [
  'Website Design',
  'UX Design',
  'Product Design',
  'Design Systems',
  'Design Engineering',
  'Something else / not sure yet',
]

const timelines = [
  'As soon as possible',
  'Within 1–2 months',
  'Within 3–6 months',
  'Exploring — no fixed date',
]

interface FormState {
  name: string
  email: string
  company: string
  website: string
  projectType: string
  building: string
  problem: string
  timeline: string
  budget: string
  extra: string
}

const initial: FormState = {
  name: '',
  email: '',
  company: '',
  website: '',
  projectType: '',
  building: '',
  problem: '',
  timeline: '',
  budget: '',
  extra: '',
}

const inputCls =
  'w-full rounded-xl border border-[var(--line)] bg-white px-4 py-3.5 text-[15px] font-normal text-[var(--ink)] placeholder:text-[var(--paper-faint)] transition-colors focus:border-[var(--blue-soft)] focus:outline-none'
const labelCls = 'mb-2 block text-sm font-bold text-[var(--ink)]'
const errCls = 'mt-2 flex items-center gap-2 text-[13px] font-semibold text-[var(--error)]'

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
    if (!form.name.trim()) next.name = 'Please tell me your name.'
    if (!form.email.trim()) next.email = 'An email address is needed to reply.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      next.email = 'That email address doesn’t look right — please check it.'
    if (!form.building.trim()) next.building = 'A sentence or two about the project is enough.'
    setErrors(next)
    if (Object.keys(next).length > 0) return

    const lines = [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      form.company && `Company: ${form.company}`,
      form.website && `Website: ${form.website}`,
      form.projectType && `Project type: ${form.projectType}`,
      '',
      `What are you building?\n${form.building}`,
      '',
      form.problem && `What problem are you solving?\n${form.problem}`,
      form.timeline && `Timeline: ${form.timeline}`,
      form.budget && `Budget: ${form.budget}`,
      form.extra && `Additional information:\n${form.extra}`,
    ]
      .filter((l) => l !== '' && l != null)
      .join('\n')

    // Spam trap filled -> silently pretend success, send nothing.
    if (honey) {
      setSent(true)
      return
    }

    // Direct delivery when an endpoint is configured; otherwise fall back
    // to opening the visitor's email app with everything pre-filled.
    if (FORM_ENDPOINT) {
      setSending(true)
      setSendError(false)
      try {
        const res = await fetch(FORM_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: form.name,
            email: form.email,
            company: form.company,
            website: form.website,
            projectType: form.projectType,
            building: form.building,
            problem: form.problem,
            timeline: form.timeline,
            budget: form.budget,
            extra: form.extra,
            _subject: `Project enquiry — ${form.name}`,
          }),
        })
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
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
      <section className="relative overflow-hidden bg-[var(--lav)] px-5 pb-20 pt-16 text-[var(--ink)] md:px-10 md:pb-28 md:pt-24">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <GradientPlanes accent intensity={0.6} className="h-full w-full opacity-50 md:opacity-75" />
        </div>
        <div className="relative mx-auto max-w-6xl">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
            {/* left — intro */}
            <Fade className="lg:col-span-5">
              <p className="eyebrow text-[var(--lav-dim)]">Contact</p>
              <h1 className="mt-6 text-5xl font-bold !leading-[1.08] tracking-[-0.015em] text-[var(--ink)] md:text-6xl">
                Have something <span className="accent-text">worth designing?</span>
              </h1>
              <p className="mt-8 max-w-md text-base font-normal !leading-relaxed text-[var(--paper-dim)] md:text-lg">
                Tell me what you're building, what's not working, and what you
                want to achieve. The more honest the brief, the more useful the
                reply — you'll hear back personally, usually within a couple of
                working days.
              </p>

              <div className="mt-12 space-y-6">
                <div className="border-t border-[var(--line)] pt-6">
                  <p className="eyebrow text-[var(--paper-faint)]">Email</p>
                  <a
                    href={mailto('Project enquiry')}
                    className="mt-2 inline-block text-lg font-bold text-[var(--ink)] underline-offset-4 transition-colors hover:text-[var(--blue-soft)] hover:underline"
                  >
                    {DISPLAY_EMAIL}
                  </a>
                </div>
                <div className="border-t border-[var(--line)] pt-6">
                  <p className="eyebrow text-[var(--paper-faint)]">Prefer to look first?</p>
                  <p className="mt-2 text-sm font-normal !leading-relaxed text-[var(--paper-dim)]">
                    The{' '}
                    <Link to="/work" className="font-semibold text-[var(--ink)] underline underline-offset-4">
                      work
                    </Link>{' '}
                    and{' '}
                    <Link to="/process" className="font-semibold text-[var(--ink)] underline underline-offset-4">
                      process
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
                className="glass-card relative rounded-2xl p-6 md:p-10"
                aria-label="Project enquiry form"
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
                  <div>
                    <label htmlFor="f-website" className={labelCls}>Website{' '}
                      <span className="text-xs font-medium text-[var(--paper-faint)]">(optional)</span></label>
                    <input
                      id="f-website"
                      type="url"
                      inputMode="url"
                      placeholder="https://"
                      className={inputCls}
                      value={form.website}
                      onChange={(e) => set('website', e.target.value)}
                    />
                  </div>
                  <div>
                    <label htmlFor="f-type" className={labelCls}>Project type</label>
                    <select
                      id="f-type"
                      className={inputCls}
                      value={form.projectType}
                      onChange={(e) => set('projectType', e.target.value)}
                    >
                      <option value="" className="bg-[var(--navy)]">Select…</option>
                      {projectTypes.map((t) => (
                        <option key={t} value={t} className="bg-[var(--navy)]">
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="f-timeline" className={labelCls}>Timeline{' '}
                      <span className="text-xs font-medium text-[var(--paper-faint)]">(optional)</span></label>
                    <select
                      id="f-timeline"
                      className={inputCls}
                      value={form.timeline}
                      onChange={(e) => set('timeline', e.target.value)}
                    >
                      <option value="" className="bg-[var(--navy)]">Select…</option>
                      {timelines.map((t) => (
                        <option key={t} value={t} className="bg-[var(--navy)]">
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="f-building" className={labelCls}>
                      What are you building? <span className="accent-text" aria-hidden>*</span>
                    </label>
                    <textarea
                      id="f-building"
                      rows={4}
                      className={inputCls}
                      placeholder="A website for… / A SaaS product that… / A redesign of…"
                      value={form.building}
                      onChange={(e) => set('building', e.target.value)}
                      aria-required="true"
                      aria-invalid={!!errors.building}
                      aria-describedby={errors.building ? 'e-building' : undefined}
                    />
                    {errors.building && (
                      <p id="e-building" role="alert" className={errCls}>
                        <span aria-hidden>⚠</span> {errors.building}
                      </p>
                    )}
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="f-problem" className={labelCls}>
                      What problem are you solving?{' '}
                      <span className="text-xs font-medium text-[var(--paper-faint)]">(optional)</span>
                    </label>
                    <textarea
                      id="f-problem"
                      rows={4}
                      className={inputCls}
                      placeholder="Who has this problem, and what does it cost them today?"
                      value={form.problem}
                      onChange={(e) => set('problem', e.target.value)}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="f-budget" className={labelCls}>Budget{' '}
                      <span className="text-xs font-medium text-[var(--paper-faint)]">(optional)</span></label>
                    <input
                      id="f-budget"
                      type="text"
                      className={inputCls}
                      placeholder="Optional — a range helps shape the right scope"
                      value={form.budget}
                      onChange={(e) => set('budget', e.target.value)}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="f-extra" className={labelCls}>
                      Additional information{' '}
                      <span className="text-xs font-medium text-[var(--paper-faint)]">(optional)</span>
                    </label>
                    <textarea
                      id="f-extra"
                      rows={3}
                      className={inputCls}
                      placeholder="Links, constraints, deadlines — anything else worth knowing."
                      value={form.extra}
                      onChange={(e) => set('extra', e.target.value)}
                    />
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

                <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    disabled={sending}
                    className="btn-pill shrink-0 justify-center whitespace-nowrap disabled:cursor-wait disabled:opacity-70"
                  >
                    {sending ? 'Sending…' : 'Send enquiry'} <span aria-hidden>→</span>
                  </button>
                  <p className="text-[12px] font-normal !leading-relaxed text-[var(--paper-faint)]">
                    {FORM_ENDPOINT
                      ? 'Sent directly to the studio — your details go nowhere else.'
                      : 'Opens your email app with everything pre-filled — your details go nowhere else.'}
                  </p>
                </div>
                {sendError && (
                  <p
                    role="alert"
                    className="mt-5 rounded-xl border border-[var(--error)] px-4 py-3 text-sm font-semibold text-[var(--error)]"
                  >
                    Something went wrong sending the enquiry. Please email{' '}
                    {DISPLAY_EMAIL} directly — apologies for the friction.
                  </p>
                )}
                {sent && (
                  <p
                    role="status"
                    className="mt-5 rounded-xl border border-[var(--blue-soft)] px-4 py-3 text-sm font-semibold text-[var(--ink)]"
                  >
                    {FORM_ENDPOINT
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
