import { scrollToId } from '@/lib/scroll'

const links = [
  { label: 'Work', hash: '#work' },
  { label: 'Studio', hash: '#about' },
  { label: 'Services', hash: '#services' },
  { label: 'Contact', hash: '#contact' },
]

export default function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[var(--light-line)] bg-white/95 backdrop-blur-sm">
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
          <img src="/logo-blue.png" alt="PRP Design Studio" className="h-8 w-auto md:h-9" />
          <span className="hidden font-mono2 text-[10px] leading-tight text-[var(--ink)] sm:block">
            PRP®
            <br />
            <span className="text-[var(--light-dim)]">Design Studio</span>
          </span>
        </a>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l, i) => (
            <a
              key={l.hash}
              href={l.hash}
              onClick={(e) => {
                e.preventDefault()
                scrollToId(l.hash)
              }}
              className="group font-mono2 text-[11px] text-[var(--ink)]"
            >
              <span className="mr-1 text-[var(--signal)]">0{i + 1}</span>
              <span className="underline-offset-4 group-hover:underline">{l.label}</span>
            </a>
          ))}
        </nav>
        <button
          onClick={() => scrollToId('#contact')}
          className="flex items-center gap-2 font-mono2 text-[11px] text-[var(--ink)]"
        >
          <span className="pulse-dot inline-block h-1.5 w-1.5 rounded-full bg-[var(--signal)]" />
          Open for projects
        </button>
      </div>
    </header>
  )
}
