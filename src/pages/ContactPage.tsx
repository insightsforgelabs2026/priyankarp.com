import { useEffect, useState, type FormEvent } from 'react'
import { initLenis } from '@/lib/scroll'
import Cursor from '@/sections/Cursor'
import Layout from '@/sections/Layout'
import Stars from '@/sections/Cosmos'
import { Fade } from '@/components/anim'
import { DISPLAY_EMAIL, mailto } from '@/lib/site'

const interests = ['UX Audit & Research', 'Product UX Design', 'Design Systems', 'UX Strategy', 'Something else']

export default function ContactPage() {
  const [copied, setCopied] = useState(false)
  const [interest, setInterest] = useState(interests[1])
  const [name, setName] = useState('')
  const [company, setCompany] = useState('')
  const [message, setMessage] = useState('')

  useEffect(() => {
    initLenis()
  }, [])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(DISPLAY_EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      /* clipboard unavailable */
    }
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const subject = `Enquiry — ${interest}${company ? ` — ${company}` : ''}`
    const body = [
      `Hi Priyanka,`,
      ``,
      `I'm ${name || '…'}${company ? ` from ${company}` : ''}.`,
      ``,
      message || '…',
      ``,
      `— Sent from priyankarp.com`,
    ].join('\n')
    window.location.href = `${mailto(subject)}&body=${encodeURIComponent(body)}`
  }

  return (
    <>
      <Cursor />
      <Layout>
        <section className="cosmos relative overflow-hidden px-5 py-24 md:px-10 md:py-32">
          <Stars count={40} />
          <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 gap-16 md:grid-cols-12">
            {/* left: pitch */}
            <div className="md:col-span-5">
              <Fade>
                <p className="font-mono2 text-[11px] uppercase tracking-[0.14em] text-[var(--violet)]">
                  Contact
                </p>
                <h1 className="mt-6 text-5xl font-extralight leading-[1.08] tracking-[-0.015em] text-white md:text-7xl">
                  Tell us where your product{' '}
                  <span className="grad-text font-light">hurts.</span>
                </h1>
                <p className="mt-7 max-w-md text-base font-light leading-relaxed text-[var(--paper-dim)]">
                  You'll get a senior point of view within two working days —
                  not a sales pitch. One new engagement at a time.
                </p>
              </Fade>
              <Fade delay={0.12}>
                <div className="mt-12 space-y-5">
                  <div className="border-t border-[var(--line)] pt-5">
                    <p className="font-mono2 text-[10px] uppercase tracking-[0.12em] text-[var(--paper-dim)]">
                      Email
                    </p>
                    <div className="mt-2 flex flex-wrap items-center gap-3">
                      <a
                        href={mailto()}
                        className="text-lg font-light text-white underline-offset-4 hover:underline"
                      >
                        {DISPLAY_EMAIL}
                      </a>
                      <button
                        onClick={copy}
                        data-cursor={copied ? 'Copied' : 'Copy'}
                        className="rounded-full border border-[var(--line)] px-3 py-1 font-mono2 text-[10px] uppercase tracking-[0.1em] text-[var(--paper-dim)] transition-colors hover:border-[var(--violet)] hover:text-white"
                      >
                        {copied ? 'Copied ✓' : 'Copy'}
                      </button>
                    </div>
                  </div>
                  <div className="border-t border-[var(--line)] pt-5">
                    <p className="font-mono2 text-[10px] uppercase tracking-[0.12em] text-[var(--paper-dim)]">
                      Based
                    </p>
                    <p className="mt-2 text-lg font-light text-white">
                      Working worldwide, remote-first
                    </p>
                  </div>
                  <div className="border-t border-[var(--line)] pt-5">
                    <p className="font-mono2 text-[10px] uppercase tracking-[0.12em] text-[var(--paper-dim)]">
                      Elsewhere
                    </p>
                    <div className="mt-2 flex gap-6 text-sm font-light text-[var(--paper-dim)]">
                      {['LinkedIn', 'Behance', 'Dribbble'].map((s) => (
                        <a key={s} href={mailto(`Via ${s}`)} className="transition-colors hover:text-white">
                          {s} ↗
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </Fade>
            </div>

            {/* right: form */}
            <Fade delay={0.15} className="md:col-span-6 md:col-start-7">
              <form
                onSubmit={submit}
                className="glass-card rounded-2xl p-7 md:p-9"
              >
                <p className="font-mono2 text-[10px] uppercase tracking-[0.12em] text-[var(--paper-dim)]">
                  I'm interested in
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {interests.map((i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setInterest(i)}
                      className={`rounded-full border px-4 py-2 text-xs font-light transition-colors ${
                        interest === i
                          ? 'border-[var(--violet)] bg-[rgba(123,92,255,0.12)] text-white'
                          : 'border-[var(--line)] text-[var(--paper-dim)] hover:border-[var(--violet)]'
                      }`}
                    >
                      {i}
                    </button>
                  ))}
                </div>

                <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <label className="block">
                    <span className="font-mono2 text-[10px] uppercase tracking-[0.12em] text-[var(--paper-dim)]">
                      Your name
                    </span>
                    <input
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      placeholder="Jane Founder"
                      className="mt-2 w-full border-b border-[var(--line)] bg-transparent pb-2.5 text-sm font-light text-white outline-none transition-colors placeholder:text-[var(--paper-dim)]/50 focus:border-[var(--violet)]"
                    />
                  </label>
                  <label className="block">
                    <span className="font-mono2 text-[10px] uppercase tracking-[0.12em] text-[var(--paper-dim)]">
                      Company / Product
                    </span>
                    <input
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Acme Inc."
                      className="mt-2 w-full border-b border-[var(--line)] bg-transparent pb-2.5 text-sm font-light text-white outline-none transition-colors placeholder:text-[var(--paper-dim)]/50 focus:border-[var(--violet)]"
                    />
                  </label>
                </div>

                <label className="mt-7 block">
                  <span className="font-mono2 text-[10px] uppercase tracking-[0.12em] text-[var(--paper-dim)]">
                    What are you building?
                  </span>
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                    rows={4}
                    placeholder="The problem, the timeline, and what success looks like…"
                    className="mt-2 w-full resize-none border-b border-[var(--line)] bg-transparent pb-2.5 text-sm font-light leading-relaxed text-white outline-none transition-colors placeholder:text-[var(--paper-dim)]/50 focus:border-[var(--violet)]"
                  />
                </label>

                <button type="submit" data-cursor="Send" className="btn-pill mt-8 w-full justify-center">
                  Send enquiry <span aria-hidden>→</span>
                </button>
                <p className="mt-4 text-center text-[11px] font-light text-[var(--paper-dim)]">
                  Opens your email client with the message pre-filled.
                </p>
              </form>
            </Fade>
          </div>
        </section>
      </Layout>
    </>
  )
}
