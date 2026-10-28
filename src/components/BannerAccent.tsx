/**
 * Per-page banner accents — restrained, structural SVG compositions that
 * reinforce each page's purpose. One cobalt accent, hairline strokes,
 * no glows, no stock graphics, no animation.
 * All aria-hidden and pointer-events-none; purely decorative.
 *
 * Shared craft rules (consistency contract):
 *  - Composition centre ~ (165, 200); elements stay inside x 50–280, y 80–320
 *  - Strokes use `stroke` / `faint`; cobalt fills only for the single accent
 *  - No text elements, no dark backing fills (ghost-outline language only)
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
  | 'process'        // five stages converging into one resolved flow
  | 'plain'          // quiet grid only (privacy, terms, sitemap, 404)

export default function BannerAccent({ variant }: { variant: Variant }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <div className="relative mx-auto h-full max-w-[1440px]">
        <svg
          className="absolute right-5 top-1/2 hidden h-[130%] w-auto -translate-y-1/2 opacity-[0.75] md:block lg:right-10"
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
          {variant === 'process' && <Process />}
          {variant === 'plain' && <Plain />}
        </svg>
      </div>
    </div>
  )
}

const stroke = 'rgba(139,139,255,0.38)'
const cobalt = '#1717E8'
const faint = 'rgba(139,139,255,0.2)'

/* Fragments that never settled — the "before" state of the untangling,
   kept deliberately faint so the ordered mark stays the subject.
   Placed high and to the left, away from each composition. */
function Echo() {
  return (
    <g opacity="0.55">
      <rect x="60" y="32" width="62" height="38" rx="3" stroke={faint} transform="rotate(-9 91 51)" />
      <line x1="66" y1="78" x2="128" y2="70" stroke={faint} strokeWidth="2" transform="rotate(6 97 74)" />
      <circle cx="146" cy="46" r="4" fill={cobalt} opacity="0.6" />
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
/* Scattered small blocks flowing into one ordered column —
   complexity organised into a clear experience. */
function ProductDesign() {
  return (
    <g>
      {[[60, 292], [104, 252], [76, 204], [122, 158], [92, 108]].map(([x, y], i) => (
        <rect key={i} x={x} y={y} width="26" height="18" stroke={faint} fill="none" />
      ))}
      <path d="M108 200 C 150 200, 160 200, 186 200" stroke={faint} fill="none" />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x="186" y={136 + i * 40} width="80" height="26" stroke={stroke} fill="none" />
      ))}
      <rect x="186" y="136" width="80" height="26" fill="none" stroke={cobalt} strokeWidth="1.5" />
    </g>
  )
}

/* Generated output → human review (eye) → approved — control stays human. */
/* Generated output → human review → approved — control stays human. */
function AI() {
  return (
    <g>
      {[0, 1, 2].map((i) => (
        <rect key={i} x="62" y={130 + i * 40} width="84" height="24" stroke={faint} fill="none" strokeDasharray={i === 1 ? '3 3' : '0'} />
      ))}
      <line x1="146" y1="170" x2="196" y2="170" stroke={stroke} />
      {/* review: checkpoint */}
      <circle cx="216" cy="170" r="15" stroke={stroke} fill="none" />
      <circle cx="216" cy="170" r="5" fill={cobalt} />
      <line x1="231" y1="170" x2="250" y2="170" stroke={stroke} />
      {/* approved */}
      <rect x="250" y="156" width="36" height="28" stroke={cobalt} strokeWidth="1.5" fill="none" />
      <path d="M257 170 l6 6 l12 -12" stroke={cobalt} strokeWidth="1.5" fill="none" />
    </g>
  )
}

/* A hierarchy under inspection — annotation markers on headline/body lines. */
/* A hierarchy under inspection — annotation marker on the headline. */
function Audit() {
  return (
    <g>
      {/* content lines */}
      <line x1="70" y1="150" x2="230" y2="150" stroke={stroke} strokeWidth="3" />
      <line x1="70" y1="180" x2="200" y2="180" stroke={faint} strokeWidth="2" />
      <line x1="70" y1="200" x2="220" y2="200" stroke={faint} strokeWidth="2" />
      <line x1="70" y1="220" x2="180" y2="220" stroke={faint} strokeWidth="2" />
      <line x1="70" y1="240" x2="206" y2="240" stroke={faint} strokeWidth="2" />
      {/* annotation: cobalt flag on the heading */}
      <circle cx="244" cy="150" r="7" stroke={cobalt} strokeWidth="1.5" fill="none" />
      <circle cx="244" cy="150" r="2" fill={cobalt} />
      <line x1="244" y1="157" x2="244" y2="188" stroke={cobalt} strokeWidth="1" strokeDasharray="2 3" />
    </g>
  )
}

/* A prioritised findings roadmap — ordered, ranked steps to a goal. */
/* A prioritised findings roadmap — rising steps, the goal step in cobalt. */
function Diagnostic() {
  return (
    <g>
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={70 + i * 70} y={250 - i * 55} width="60" height="36" stroke={i === 2 ? cobalt : stroke} strokeWidth={i === 2 ? 1.5 : 1} fill="none" />
          {/* rank tick — small bar instead of a digit */}
          <line x1={70 + i * 70 + 10} y1={250 - i * 55 + 12} x2={70 + i * 70 + 10 + 12 + i * 8} y2={250 - i * 55 + 12} stroke={i === 2 ? cobalt : faint} strokeWidth="2" />
          <line x1={70 + i * 70 + 10} y1={250 - i * 55 + 20} x2={70 + i * 70 + 10 + 24} y2={250 - i * 55 + 20} stroke={faint} strokeWidth="2" />
        </g>
      ))}
      <line x1="130" y1="256" x2="140" y2="206" stroke={faint} />
      <line x1="200" y1="201" x2="210" y2="151" stroke={faint} />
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
        <rect x="104" y="130" width="176" height="146" rx="6" stroke={stroke} fill="none" />
        {/* chrome bar */}
        <line x1="104" y1="152" x2="280" y2="152" stroke={stroke} />
        <circle cx="118" cy="141" r="2.5" fill={faint} />
        <circle cx="129" cy="141" r="2.5" fill={faint} />
        <circle cx="140" cy="141" r="2.5" fill={faint} />
        <rect x="156" y="136" width="80" height="10" rx="5" stroke={faint} />
        {/* masthead */}
        <line x1="122" y1="176" x2="212" y2="176" stroke={stroke} strokeWidth="4" />
        <line x1="122" y1="189" x2="192" y2="189" stroke={stroke} strokeWidth="4" />
        <line x1="122" y1="205" x2="240" y2="205" stroke={faint} strokeWidth="2" />
        <line x1="122" y1="215" x2="228" y2="215" stroke={faint} strokeWidth="2" />
        {/* CTA button */}
        <rect x="122" y="231" width="54" height="17" rx="8.5" fill={cobalt} />
        {/* content blocks */}
        <rect x="194" y="230" width="32" height="24" rx="3" stroke={faint} />
        <rect x="234" y="230" width="32" height="24" rx="3" stroke={faint} />
      </g>
    </g>
  )
}

/* Two browser windows — the real shipped work, not abstract frames.
   Same chrome/masthead language as the website-design window. */
function Work() {
  return (
    <g>
      {/* window one */}
      <g>
        <rect x="56" y="128" width="112" height="92" rx="4" stroke={stroke} fill="none" />
        <line x1="56" y1="143" x2="168" y2="143" stroke={faint} />
        <circle cx="64" cy="135.5" r="1.8" fill={faint} />
        <circle cx="72" cy="135.5" r="1.8" fill={faint} />
        <line x1="66" y1="157" x2="140" y2="157" stroke={stroke} strokeWidth="2.5" />
        <line x1="66" y1="167" x2="126" y2="167" stroke={faint} strokeWidth="1.5" />
        <rect x="66" y="178" width="44" height="30" rx="2" stroke={faint} />
        <rect x="116" y="178" width="44" height="30" rx="2" stroke={faint} />
        <rect x="66" y="200" width="26" height="9" rx="4.5" fill={cobalt} />
      </g>
      {/* window two, offset */}
      <g>
        <rect x="176" y="150" width="112" height="92" rx="4" stroke={stroke} fill="none" />
        <line x1="176" y1="165" x2="288" y2="165" stroke={faint} />
        <circle cx="184" cy="157.5" r="1.8" fill={faint} />
        <circle cx="192" cy="157.5" r="1.8" fill={faint} />
        <line x1="186" y1="179" x2="260" y2="179" stroke={stroke} strokeWidth="2.5" />
        <line x1="186" y1="189" x2="246" y2="189" stroke={faint} strokeWidth="1.5" />
        <rect x="186" y="200" width="44" height="30" rx="2" stroke={faint} />
        <rect x="236" y="200" width="44" height="30" rx="2" stroke={faint} />
        <rect x="186" y="222" width="26" height="9" rx="4.5" stroke={faint} fill="none" />
      </g>
      {/* shared craft link */}
      <line x1="168" y1="196" x2="176" y2="188" stroke={cobalt} strokeWidth="1" />
    </g>
  )
}

/* About — an editorial masthead: headline bars, a cobalt drop rule,
   and column guides. Restraint as a statement. */
function About() {
  return (
    <g>
      {/* masthead block */}
      <line x1="70" y1="120" x2="250" y2="120" stroke={stroke} strokeWidth="5" />
      <line x1="70" y1="140" x2="210" y2="140" stroke={stroke} strokeWidth="5" />
      <line x1="70" y1="170" x2="260" y2="170" stroke={faint} strokeWidth="2" />
      <line x1="70" y1="182" x2="238" y2="182" stroke={faint} strokeWidth="2" />
      <line x1="70" y1="194" x2="250" y2="194" stroke={faint} strokeWidth="2" />
      {/* cobalt drop rule */}
      <line x1="70" y1="120" x2="70" y2="240" stroke={cobalt} strokeWidth="3" />
      {/* column guides */}
      <line x1="110" y1="230" x2="110" y2="300" stroke={faint} />
      <line x1="180" y1="230" x2="180" y2="300" stroke={faint} />
      <line x1="250" y1="230" x2="250" y2="300" stroke={faint} />
      <line x1="70" y1="230" x2="290" y2="230" stroke={stroke} />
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

/* Four stage marks joined by one rising line — Discover → Define →
   Structure → Design, resolving at the final cobalt point. */
function Process() {
  return (
    <g>
      <path d="M56 290 C 96 268, 108 244, 128 228 S 168 196, 188 178 S 228 146, 246 132 S 266 114, 276 106" stroke={stroke} fill="none" />
      {[0, 1, 2, 3, 4].map((i) => {
        const pts = [[56, 290], [128, 228], [188, 178], [246, 132], [276, 106]][i]
        const last = i === 4
        return (
          <g key={i}>
            <circle cx={pts[0]} cy={pts[1]} r={last ? 7 : 5} stroke={last ? cobalt : stroke} strokeWidth="1.5" fill="none" />
            {last && <circle cx={pts[0]} cy={pts[1]} r="2.5" fill={cobalt} />}
            <line x1={pts[0] - 10} y1={pts[1] + 22} x2={pts[0] + 10 + i * 5} y2={pts[1] + 22} stroke={last ? cobalt : faint} strokeWidth="2" />
          </g>
        )
      })}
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
