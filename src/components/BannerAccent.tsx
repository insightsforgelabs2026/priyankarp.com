/**
 * Per-page banner accents — restrained, typographic/structural SVG
 * compositions that reinforce each page's purpose. One cobalt accent,
 * hairline strokes, no glows, no stock graphics, no animation.
 * All aria-hidden and pointer-events-none; purely decorative.
 */

type Variant =
  | 'home'           // architectural grid converging to a point of clarity
  | 'services'       // three connected disciplines
  | 'product-design' // interface blocks organised into a clear flow
  | 'ai-ml-experience' // human-in-the-loop: generated output → review → approval
  | 'ux-design-audit'  // annotation markers over a hierarchy
  | 'ux-diagnostic'    // prioritised findings roadmap
  | 'website-design-development' // editorial masthead / type specimen
  | 'work'           // two framed project panels
  | 'about'          // single portrait/monogram mark + editorial rule
  | 'contact'        // one purposeful element: an open channel
  | 'tools'          // calibrated gauge / measurement marks
  | 'plain'          // quiet grid only (privacy, terms, sitemap, 404)

export default function BannerAccent({ variant }: { variant: Variant }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <div className="relative mx-auto h-full max-w-[1440px]">
        <svg
          className="absolute right-5 top-1/2 hidden h-[130%] w-auto -translate-y-1/2 opacity-[0.5] md:block lg:right-10"
          viewBox="0 0 320 400"
          fill="none"
        >
          {/* Untangling echo — three still-scattered fragments beside the
              ordered mark, telling "complexity → clarity" on every page. */}
          <Echo />
          {variant === 'home' && <Home />}
          {variant === 'services' && <Services />}
          {variant === 'product-design' && <ProductDesign />}
          {variant === 'ai-ml-experience' && <AI />}
          {variant === 'ux-design-audit' && <Audit />}
          {variant === 'ux-diagnostic' && <Diagnostic />}
          {variant === 'website-design-development' && <Brand />}
          {variant === 'work' && <Work />}
          {variant === 'about' && <About />}
          {variant === 'contact' && <Contact />}
          {variant === 'tools' && <Tools />}
          {variant === 'plain' && <Plain />}
        </svg>
      </div>
    </div>
  )
}

const stroke = 'rgba(139,139,255,0.28)'
const cobalt = '#1717E8'
const faint = 'rgba(139,139,255,0.14)'

/* Fragments that never settled — the "before" state of the untangling,
   kept deliberately faint so the ordered mark stays the subject. */
function Echo() {
  return (
    <g opacity="0.55">
      <rect x="18" y="52" width="74" height="46" rx="3" stroke={faint} transform="rotate(-11 55 75)" />
      <line x1="30" y1="330" x2="104" y2="318" stroke={faint} strokeWidth="2" transform="rotate(7 67 324)" />
      <circle cx="46" cy="212" r="4" fill={cobalt} opacity="0.6" />
    </g>
  )
}

/* Architectural grid lines converging right-to-left to a single point —
   complexity resolved to clarity. */
function Home() {
  return (
    <g>
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <line key={i} x1="0" y1={40 + i * 46} x2="300" y2="200" stroke={i % 3 === 0 ? stroke : faint} strokeWidth="1" />
      ))}
      <circle cx="300" cy="200" r="4" fill={cobalt} />
    </g>
  )
}

/* Three nodes joined by one continuous path — connected disciplines. */
function Services() {
  return (
    <g>
      <path d="M40 320 C 120 240, 160 240, 160 160 S 200 80, 280 60" stroke={stroke} strokeWidth="1" />
      <circle cx="40" cy="320" r="5" stroke={stroke} fill="none" />
      <circle cx="160" cy="160" r="5" stroke={stroke} fill="none" />
      <circle cx="280" cy="60" r="5" fill={cobalt} />
      <line x1="160" y1="160" x2="160" y2="320" stroke={faint} strokeDasharray="2 4" />
    </g>
  )
}

/* Scattered small blocks flowing into one ordered column —
   complexity organised into a clear experience. */
function ProductDesign() {
  return (
    <g>
      {[[20, 300], [70, 260], [40, 200], [90, 160], [60, 110]].map(([x, y], i) => (
        <rect key={i} x={x} y={y} width="26" height="18" stroke={faint} fill="none" />
      ))}
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x="220" y={140 + i * 40} width="80" height="26" stroke={stroke} fill="none" />
      ))}
      <line x1="120" y1="200" x2="220" y2="200" stroke={cobalt} strokeWidth="1" />
      <rect x="220" y="140" width="80" height="26" fill="none" stroke={cobalt} strokeWidth="1.5" />
    </g>
  )
}

/* Generated output → human review (eye) → approved — control stays human. */
function AI() {
  return (
    <g>
      {[0, 1, 2].map((i) => (
        <rect key={i} x="30" y={120 + i * 44} width="90" height="28" stroke={faint} fill="none" strokeDasharray={i === 1 ? '3 3' : '0'} />
      ))}
      <line x1="120" y1="164" x2="190" y2="164" stroke={stroke} />
      {/* review: a simple eye / checkpoint */}
      <circle cx="215" cy="164" r="16" stroke={stroke} fill="none" />
      <circle cx="215" cy="164" r="5" fill={cobalt} />
      <line x1="231" y1="164" x2="270" y2="164" stroke={stroke} />
      {/* approved */}
      <rect x="270" y="148" width="40" height="32" stroke={cobalt} strokeWidth="1.5" fill="none" />
      <path d="M278 164 l7 7 l14 -14" stroke={cobalt} strokeWidth="1.5" fill="none" />
    </g>
  )
}

/* A hierarchy under inspection — annotation markers on headline/body lines. */
function Audit() {
  return (
    <g>
      {/* content lines */}
      <line x1="60" y1="140" x2="240" y2="140" stroke={stroke} strokeWidth="3" />
      <line x1="60" y1="170" x2="200" y2="170" stroke={faint} strokeWidth="2" />
      <line x1="60" y1="190" x2="220" y2="190" stroke={faint} strokeWidth="2" />
      <line x1="60" y1="210" x2="180" y2="210" stroke={faint} strokeWidth="2" />
      {/* annotation: cobalt flag on the heading + marker */}
      <circle cx="250" cy="140" r="7" stroke={cobalt} strokeWidth="1.5" fill="none" />
      <line x1="250" y1="147" x2="250" y2="180" stroke={cobalt} strokeWidth="1" strokeDasharray="2 3" />
      <text x="240" y="200" fill={cobalt} fontSize="11" fontFamily="monospace">1</text>
    </g>
  )
}

/* A prioritised findings roadmap — ordered, ranked steps to a goal. */
function Diagnostic() {
  return (
    <g>
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={40 + i * 90} y={240 - i * 60} width="64" height="40" stroke={i === 2 ? cobalt : stroke} strokeWidth={i === 2 ? 1.5 : 1} fill="none" />
          <text x={40 + i * 90 + 8} y={240 - i * 60 + 16} fill={i === 2 ? cobalt : stroke} fontSize="11" fontFamily="monospace">{`0${i + 1}`}</text>
        </g>
      ))}
      <line x1="104" y1="240" x2="130" y2="180" stroke={faint} />
      <line x1="194" y1="180" x2="220" y2="120" stroke={faint} />
    </g>
  )
}

/* Editorial masthead — oversized letterform + column rules (brand + website). */
/* Websites & Brand Design — a page being built: scattered wireframe parts
   behind, one resolved browser window in front. */
function Brand() {
  return (
    <g>
      {/* unresolved wireframe, tilted behind */}
      <g opacity="0.75" transform="rotate(-8 90 130)">
        <rect x="26" y="72" width="150" height="104" rx="4" stroke={faint} />
        <line x1="40" y1="96" x2="110" y2="96" stroke={faint} strokeWidth="3" />
        <line x1="40" y1="112" x2="140" y2="112" stroke={faint} strokeWidth="2" />
        <line x1="40" y1="126" x2="128" y2="126" stroke={faint} strokeWidth="2" />
        <rect x="40" y="142" width="34" height="12" rx="6" stroke={faint} />
      </g>
      {/* resolved browser window */}
      <g>
        <rect x="92" y="150" width="212" height="176" rx="6" stroke={stroke} fill="rgba(7,7,26,0.55)" />
        {/* chrome bar */}
        <line x1="92" y1="176" x2="304" y2="176" stroke={stroke} />
        <circle cx="108" cy="163" r="3" fill={faint} />
        <circle cx="120" cy="163" r="3" fill={faint} />
        <circle cx="132" cy="163" r="3" fill={faint} />
        <rect x="148" y="158" width="96" height="10" rx="5" stroke={faint} />
        {/* masthead */}
        <line x1="112" y1="202" x2="212" y2="202" stroke={stroke} strokeWidth="4" />
        <line x1="112" y1="216" x2="188" y2="216" stroke={stroke} strokeWidth="4" />
        <line x1="112" y1="232" x2="240" y2="232" stroke={faint} strokeWidth="2" />
        <line x1="112" y1="243" x2="226" y2="243" stroke={faint} strokeWidth="2" />
        {/* CTA button */}
        <rect x="112" y="260" width="58" height="18" rx="9" fill={cobalt} />
        {/* content blocks */}
        <rect x="196" y="258" width="40" height="30" rx="3" stroke={faint} />
        <rect x="244" y="258" width="40" height="30" rx="3" stroke={faint} />
        <line x1="112" y1="306" x2="284" y2="306" stroke={faint} strokeWidth="2" strokeDasharray="10 8" />
      </g>
    </g>
  )
}

/* Two framed panels — the two real projects. */
function Work() {
  return (
    <g>
      <rect x="40" y="130" width="110" height="150" stroke={stroke} fill="none" />
      <rect x="170" y="110" width="110" height="150" stroke={stroke} fill="none" />
      <line x1="52" y1="150" x2="138" y2="150" stroke={faint} strokeWidth="3" />
      <line x1="182" y1="130" x2="268" y2="130" stroke={faint} strokeWidth="3" />
      <line x1="150" y1="205" x2="170" y2="185" stroke={cobalt} strokeWidth="1" />
    </g>
  )
}

/* Single monogram mark + editorial rule — personal, credible. */
function About() {
  return (
    <g>
      <circle cx="160" cy="200" r="70" stroke={stroke} fill="none" />
      <text x="160" y="228" fill={cobalt} fontSize="64" fontWeight="800" textAnchor="middle" fontFamily="Manrope, sans-serif">P</text>
      <line x1="60" y1="310" x2="260" y2="310" stroke={stroke} />
    </g>
  )
}

/* One open channel — a single line leading to a point of contact. */
function Contact() {
  return (
    <g>
      <path d="M40 300 C 120 300, 120 200, 220 200 S 260 160, 280 160" stroke={stroke} fill="none" />
      <circle cx="280" cy="160" r="8" stroke={cobalt} strokeWidth="1.5" fill="none" />
      <circle cx="280" cy="160" r="3" fill={cobalt} />
      <text x="30" y="320" fill={faint} fontSize="12" fontFamily="monospace">hello@</text>
    </g>
  )
}

/* Calibrated gauge — measurement marks for the friction calculator. */
function Tools() {
  return (
    <g>
      <path d="M60 260 A 110 110 0 0 1 280 260" stroke={stroke} fill="none" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => {
        const a = (Math.PI * (200 - i * 28)) / 180
        const x1 = 170 + 88 * Math.cos(a), y1 = 260 - 88 * Math.sin(a)
        const x2 = 170 + 104 * Math.cos(a), y2 = 260 - 104 * Math.sin(a)
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={i === 4 ? cobalt : faint} strokeWidth={i === 4 ? 2 : 1} />
      })}
      <line x1="170" y1="260" x2="236" y2="196" stroke={cobalt} strokeWidth="1.5" />
      <circle cx="170" cy="260" r="5" fill={cobalt} />
    </g>
  )
}

/* Quiet structural rule — for legal/utility pages. */
function Plain() {
  return (
    <g>
      {[0, 1, 2, 3, 4].map((i) => (
        <line key={i} x1="80" y1={120 + i * 40} x2={280 - i * 30} y2={120 + i * 40} stroke={faint} strokeWidth="1" />
      ))}
      <circle cx="280" cy="120" r="3" fill={cobalt} />
    </g>
  )
}
