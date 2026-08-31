import { scrollToId } from '@/lib/scroll'

const links = [
  { label: 'Services', hash: '#services' },
  { label: 'Work', hash: '#work' },
  { label: 'Studio', hash: '#studio' },
  { label: 'Why PRP', hash: '#why' },
  { label: 'Contact', hash: '#contact' },
]

export default function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[var(--line)] bg-[rgba(5,7,15,0.72)] backdrop-blur-md">
      <div className="flex items-center justify-between px-5 py-3.5 md:px-10">
        <a
          href="#top"
          data-cursor="TOP"
          onClick={(e) => {
            e.preventDefault()
            scrollToId('#top')
          }}
          className="flex items-center gap-3"
        >
          <img src="/logo-white.png" alt="PRP Design Studio" className="h-8 w-auto md:h-9" />
          <span className="hidden font-mono2 text-[10px] leading-tight text-white sm:block">
            PRP®
            <br />
            <span className="text-[var(--paper-dim)]">Design Studio</span>
          </span>
        </a>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.hash}
              href={l.hash}
              onClick={(e) => {
                e.preventDefault()
                scrollToId(l.hash)
              }}
              className="text-sm font-light text-[var(--paper-dim)] transition-colors hover:text-white"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <a
          href={`mailto:hello@priyankarp.com?subject=Project enquiry`}
          data-cursor="Send"
          className="btn-pill !py-2.5 !text-[13px]"
        >
          Send Enquiry
          <span aria-hidden>→</span>
        </a>
      </div>
    </header>
  )
}
