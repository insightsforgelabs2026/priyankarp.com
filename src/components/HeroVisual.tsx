/**
 * Hero right-side visual — an original abstract composition illustrating
 * digital product design: layered interface panels, a restrained data
 * visualisation, design-system components, grid lines and connector paths.
 * Conceptual, not a client screenshot. Decorative: hidden from assistive tech.
 */
export default function HeroVisual() {
  const stroke = 'rgba(139,139,255,0.38)'
  const faint = 'rgba(139,139,255,0.2)'
  const cobalt = '#1717E8'

  return (
    <div aria-hidden="true" className="relative select-none">
      <svg viewBox="0 0 560 440" className="h-auto w-full" fill="none">
        {/* grid underlay */}
        {[70, 140, 210, 280, 350, 420, 490].map((x) => (
          <line key={`v${x}`} x1={x} y1="20" x2={x} y2="420" stroke={faint} strokeOpacity="0.35" strokeDasharray="2 8" />
        ))}
        {[90, 180, 270, 360].map((y) => (
          <line key={`h${y}`} x1="30" y1={y} x2="530" y2={y} stroke={faint} strokeOpacity="0.35" strokeDasharray="2 8" />
        ))}

        {/* back panel — navigation structure */}
        <g transform="rotate(-4 190 130)">
          <rect x="70" y="46" width="240" height="168" rx="6" stroke={faint} />
          <line x1="70" y1="76" x2="310" y2="76" stroke={faint} />
          <circle cx="86" cy="61" r="3" stroke={faint} />
          <circle cx="98" cy="61" r="3" stroke={faint} />
          <line x1="88" y1="98" x2="180" y2="98" stroke={faint} strokeWidth="4" />
          <line x1="88" y1="122" x2="240" y2="122" stroke={faint} />
          <line x1="88" y1="140" x2="214" y2="140" stroke={faint} />
          <line x1="88" y1="158" x2="252" y2="158" stroke={faint} />
          <rect x="88" y="176" width="64" height="22" rx="11" stroke={faint} />
          <rect x="162" y="176" width="64" height="22" rx="11" stroke={faint} />
        </g>

        {/* connector path: back panel -> front panel */}
        <path d="M310 130 C 360 130, 350 180, 396 180" stroke={cobalt} strokeOpacity="0.85" strokeDasharray="1 6" strokeLinecap="round" />
        <circle cx="310" cy="130" r="4" fill={cobalt} />
        <circle cx="396" cy="180" r="4" fill={cobalt} />

        {/* front panel — resolved interface */}
        <g>
          <rect x="200" y="120" width="280" height="196" rx="8" stroke={stroke} strokeWidth="1.5" fill="rgba(8,9,27,0.72)" />
          <line x1="200" y1="152" x2="480" y2="152" stroke={stroke} />
          <circle cx="218" cy="136" r="3.5" stroke={stroke} />
          <circle cx="232" cy="136" r="3.5" stroke={stroke} />
          <line x1="224" y1="176" x2="340" y2="176" stroke={stroke} strokeWidth="5" />
          <line x1="224" y1="200" x2="416" y2="200" stroke={stroke} />
          <line x1="224" y1="218" x2="392" y2="218" stroke={stroke} />
          <line x1="224" y1="244" x2="224" y2="296" stroke={faint} />
          <line x1="224" y1="296" x2="452" y2="296" stroke={faint} />
          {/* content blocks */}
          <rect x="236" y="252" width="60" height="44" rx="4" stroke={stroke} />
          <rect x="308" y="252" width="60" height="44" rx="4" stroke={stroke} />
          <rect x="380" y="252" width="60" height="44" rx="4" stroke={stroke} />
          {/* cobalt CTA pill */}
          <rect x="224" y="228" width="76" height="18" rx="9" fill={cobalt} />
        </g>

        {/* chart panel — data visualisation */}
        <g>
          <rect x="96" y="286" width="180" height="110" rx="6" stroke={stroke} fill="rgba(8,9,27,0.72)" />
          <line x1="118" y1="312" x2="196" y2="312" stroke={stroke} strokeWidth="4" />
          <line x1="118" y1="330" x2="258" y2="330" stroke={faint} />
          <line x1="118" y1="346" x2="258" y2="346" stroke={faint} />
          <line x1="118" y1="362" x2="258" y2="362" stroke={faint} />
          {/* bars */}
          <rect x="126" y="352" width="14" height="26" fill={stroke} fillOpacity="0.55" />
          <rect x="150" y="344" width="14" height="34" fill={stroke} fillOpacity="0.55" />
          <rect x="174" y="356" width="14" height="22" fill={stroke} fillOpacity="0.55" />
          <rect x="198" y="336" width="14" height="42" fill={stroke} fillOpacity="0.55" />
          <rect x="222" y="328" width="14" height="50" fill={cobalt} />
          <line x1="118" y1="378" x2="258" y2="378" stroke={stroke} />
        </g>

        {/* connector: front panel -> chart panel */}
        <path d="M222 316 C 222 340, 210 344, 186 344" stroke={cobalt} strokeOpacity="0.85" strokeDasharray="1 6" strokeLinecap="round" transform="translate(60 -30)" />
        <circle cx="282" cy="286" r="4" fill={cobalt} />

        {/* design-system components row */}
        <g>
          <rect x="330" y="352" width="22" height="22" rx="4" stroke={stroke} />
          <rect x="362" y="352" width="22" height="22" rx="4" stroke={stroke} />
          <rect x="394" y="352" width="22" height="22" rx="4" fill={cobalt} />
          <rect x="330" y="386" width="86" height="20" rx="10" stroke={stroke} />
          <circle cx="452" cy="363" r="9" stroke={stroke} />
          <circle cx="452" cy="363" r="3" fill={stroke} />
        </g>
        <path d="M420 316 L 405 352" stroke={faint} />
        <circle cx="405" cy="352" r="3" fill={stroke} />

        {/* typography scale marker */}
        <g>
          <line x1="506" y1="96" x2="546" y2="96" stroke={stroke} strokeWidth="5" />
          <line x1="506" y1="116" x2="538" y2="116" stroke={stroke} strokeWidth="4" />
          <line x1="506" y1="134" x2="530" y2="134" stroke={stroke} strokeWidth="3" />
          <line x1="506" y1="150" x2="524" y2="150" stroke={faint} strokeWidth="2" />
        </g>
        <path d="M480 170 L 520 160" stroke={faint} />
      </svg>
    </div>
  )
}
