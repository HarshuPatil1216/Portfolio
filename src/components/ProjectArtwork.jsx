/**
 * Bespoke vector artwork tailored to each project's exact technical domain.
 * Uses the portfolio's deep black + electric purple/violet visual system.
 */
export default function ProjectArtwork({ variant, className = '' }) {
  switch (variant) {
    case 'smarthand':
      return <SmartHandArtwork className={className} />;
    case 'creditlens':
      return <CreditLensArtwork className={className} />;
    case 'civicconnect':
      return <CivicConnectArtwork className={className} />;
    case 'saferide':
      return <SafeRideArtwork className={className} />;
    case 'hotel-maitri':
      return <HotelMaitriArtwork className={className} />;
    case 'rose-suppliers':
      return <RoseSuppliersArtwork className={className} />;
    case 'nagar-drishti':
      return <NagarDrishtiArtwork className={className} />;
    default:
      return <SmartHandArtwork className={className} />;
  }
}

function SmartHandArtwork({ className }) {
  return (
    <svg
      viewBox="0 0 600 380"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="sh-glow" cx="46%" cy="50%" r="55%">
          <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.34" />
          <stop offset="60%" stopColor="#8B5CF6" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#08080D" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="sh-bg" x1="0" y1="0" x2="600" y2="380" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#121022" />
          <stop offset="100%" stopColor="#090910" />
        </linearGradient>
        <linearGradient id="sh-bone" x1="180" y1="60" x2="360" y2="310" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#C4B5FD" />
          <stop offset="100%" stopColor="#8B5CF6" />
        </linearGradient>
      </defs>

      <rect width="600" height="380" fill="url(#sh-bg)" />
      <rect width="600" height="380" fill="url(#sh-glow)" />

      {/* Faint CV tracking grid */}
      <g stroke="rgba(196,181,253,0.07)" strokeWidth="1">
        {[60, 120, 180, 240, 300, 360, 420, 480, 540].map((x) => (
          <line key={`v-${x}`} x1={x} y1="0" x2={x} y2="380" />
        ))}
        {[60, 120, 180, 240, 300, 360].map((y) => (
          <line key={`h-${y}`} x1="0" y1={y} x2="600" y2={y} />
        ))}
      </g>

      {/* Camera viewfinder frame corners */}
      <g stroke="#A855F7" strokeWidth="2" strokeLinecap="round" opacity="0.65">
        <path d="M44 74V46H72" />
        <path d="M556 74V46H528" />
        <path d="M44 306V334H72" />
        <path d="M556 306V334H528" />
      </g>

      {/* Virtual cursor trajectory */}
      <path
        d="M275 88 C 340 58, 412 88, 456 142"
        stroke="#C4B5FD"
        strokeWidth="1.75"
        strokeDasharray="5 6"
        opacity="0.7"
      />
      <circle cx="456" cy="142" r="24" stroke="#8B5CF6" strokeWidth="1.5" opacity="0.45" />
      <circle cx="456" cy="142" r="11" stroke="#C4B5FD" strokeWidth="1.5" opacity="0.85" />
      <path
        d="M456 142 L456 164 L463 158 L470 167 L474 164 L467 155 L476 154 Z"
        fill="#F8F8FC"
      />

      {/* 21-point inspired hand skeleton */}
      <g stroke="url(#sh-bone)" strokeWidth="2.4" strokeLinecap="round" opacity="0.92">
        {/* Palm fan */}
        <line x1="230" y1="298" x2="178" y2="238" />
        <line x1="230" y1="298" x2="210" y2="196" />
        <line x1="230" y1="298" x2="250" y2="188" />
        <line x1="230" y1="298" x2="286" y2="198" />
        <line x1="230" y1="298" x2="314" y2="220" />
        <line x1="210" y1="196" x2="250" y2="188" />
        <line x1="250" y1="188" x2="286" y2="198" />
        <line x1="286" y1="198" x2="314" y2="220" />

        {/* Thumb */}
        <line x1="178" y1="238" x2="148" y2="206" />
        <line x1="148" y1="206" x2="132" y2="172" />

        {/* Index (extended pointer) */}
        <line x1="210" y1="196" x2="218" y2="146" />
        <line x1="218" y1="146" x2="238" y2="108" />
        <line x1="238" y1="108" x2="262" y2="86" />

        {/* Middle */}
        <line x1="250" y1="188" x2="254" y2="142" />
        <line x1="254" y1="142" x2="258" y2="106" />

        {/* Ring */}
        <line x1="286" y1="198" x2="294" y2="158" />
        <line x1="294" y1="158" x2="300" y2="132" />

        {/* Pinky */}
        <line x1="314" y1="220" x2="328" y2="188" />
        <line x1="328" y1="188" x2="338" y2="164" />
      </g>

      {/* Landmark nodes */}
      {[
        [230, 298], [178, 238], [148, 206], [132, 172],
        [210, 196], [218, 146], [238, 108], [262, 86],
        [250, 188], [254, 142], [258, 106],
        [286, 198], [294, 158], [300, 132],
        [314, 220], [328, 188], [338, 164],
      ].map(([cx, cy], idx) => (
        <g key={idx}>
          <circle cx={cx} cy={cy} r={idx === 7 ? 11 : 6.5} fill="#8B5CF6" opacity={idx === 7 ? 0.3 : 0.18} />
          <circle
            cx={cx}
            cy={cy}
            r={idx === 7 ? 5 : 3.2}
            fill={idx === 7 ? '#F8F8FC' : '#C4B5FD'}
          />
        </g>
      ))}

      {/* Subtle facial recognition wireframe panel (right bottom) */}
      <g transform="translate(418, 212)">
        <rect
          width="116"
          height="96"
          rx="14"
          fill="rgba(16,16,26,0.85)"
          stroke="rgba(139,92,246,0.45)"
          strokeWidth="1.2"
        />
        <ellipse cx="58" cy="46" rx="22" ry="27" stroke="#A855F7" strokeWidth="1.4" strokeDasharray="3 3" opacity="0.85" />
        <circle cx="49" cy="41" r="2.2" fill="#C4B5FD" />
        <circle cx="67" cy="41" r="2.2" fill="#C4B5FD" />
        <path d="M50 56 Q58 63 66 56" stroke="#34D399" strokeWidth="1.8" strokeLinecap="round" fill="none" />
        <line x1="20" y1="82" x2="96" y2="82" stroke="rgba(196,181,253,0.18)" strokeWidth="2" strokeLinecap="round" />
        <line x1="20" y1="82" x2="72" y2="82" stroke="#8B5CF6" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* Top left minimalist HUD pill */}
      <g transform="translate(62, 62)">
        <rect width="128" height="28" rx="14" fill="rgba(16,16,26,0.82)" stroke="rgba(139,92,246,0.35)" />
        <circle cx="16" cy="14" r="3.5" fill="#34D399" />
        <text x="28" y="18" fill="#E4E4F0" fontSize="10.5" fontFamily="Space Grotesk, sans-serif" fontWeight="600">
          Hand Tracking
        </text>
      </g>
    </svg>
  );
}

function CreditLensArtwork({ className }) {
  return (
    <svg viewBox="0 0 480 280" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="cl-bg" x1="0" y1="0" x2="480" y2="280" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#141127" />
          <stop offset="100%" stopColor="#090910" />
        </linearGradient>
        <radialGradient id="cl-glow" cx="50%" cy="46%" r="52%">
          <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#090910" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="480" height="280" fill="url(#cl-bg)" />
      <rect width="480" height="280" fill="url(#cl-glow)" />

      {/* Concentric lens rings */}
      <circle cx="240" cy="140" r="108" stroke="rgba(139,92,246,0.18)" strokeWidth="1" />
      <circle cx="240" cy="140" r="82" stroke="rgba(168,85,247,0.28)" strokeWidth="1.2" strokeDasharray="6 6" />
      <circle cx="240" cy="140" r="56" stroke="rgba(196,181,253,0.42)" strokeWidth="1.6" />

      {/* Balanced credit spectrum panel */}
      <g transform="translate(86, 86)">
        <rect width="308" height="108" rx="16" fill="rgba(12,12,20,0.88)" stroke="rgba(139,92,246,0.34)" />
        <g transform="translate(26, 26)">
          <text x="0" y="0" fill="#C4B5FD" fontSize="11" fontFamily="Space Grotesk, sans-serif" fontWeight="600">
            FAIRNESS ANALYSIS
          </text>
          {/* Equal balance tracks */}
          {[22, 42, 62].map((y, idx) => (
            <g key={y}>
              <rect x="0" y={y} width="196" height="8" rx="4" fill="rgba(255,255,255,0.06)" />
              <rect
                x="0"
                y={y}
                width={[138, 152, 126][idx]}
                height="8"
                rx="4"
                fill={idx === 1 ? '#A855F7' : '#8B5CF6'}
                opacity={0.75 + idx * 0.08}
              />
              <circle cx={[138, 152, 126][idx]} cy={y + 4} r="4.5" fill="#F8F8FC" />
            </g>
          ))}
        </g>
        {/* Lens emblem */}
        <g transform="translate(254, 54)">
          <circle r="24" fill="rgba(139,92,246,0.16)" stroke="#A855F7" strokeWidth="1.8" />
          <path d="M-8 0 L-2 6 L10 -6" stroke="#F8F8FC" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </g>
    </svg>
  );
}

function CivicConnectArtwork({ className }) {
  return (
    <svg viewBox="0 0 480 280" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="cc-bg" x1="0" y1="0" x2="480" y2="280" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#121022" />
          <stop offset="100%" stopColor="#090910" />
        </linearGradient>
      </defs>
      <rect width="480" height="280" fill="url(#cc-bg)" />

      {/* Minimal city map streets */}
      <g stroke="rgba(196,181,253,0.1)" strokeWidth="10">
        <path d="M-20 82 L500 112" />
        <path d="M-20 202 L500 176" />
        <path d="M126 -20 L152 300" />
        <path d="M332 -20 L310 300" />
      </g>
      <g stroke="rgba(139,92,246,0.22)" strokeWidth="1.2" strokeDasharray="4 5">
        <path d="M110 140 L240 120 L368 158" />
      </g>

      {/* Civic pins */}
      {[
        { x: 112, y: 140, c: '#8B5CF6' },
        { x: 368, y: 158, c: '#A855F7' },
        { x: 204, y: 74, c: '#C4B5FD' },
      ].map((p, idx) => (
        <g key={idx} transform={`translate(${p.x}, ${p.y})`}>
          <circle r="18" fill={p.c} opacity="0.16" />
          <path
            d="M0 -14 C-7.5 -14 -13 -8.5 -13 -1.5 C-13 7.5 0 18 0 18 C0 18 13 7.5 13 -1.5 C13 -8.5 7.5 -14 0 -14 Z"
            fill={p.c}
          />
          <circle cy="-2" r="4.5" fill="#08080D" />
        </g>
      ))}

      {/* Android report card frame */}
      <g transform="translate(184, 52)">
        <rect width="112" height="178" rx="22" fill="#0E0E18" stroke="rgba(168,85,247,0.58)" strokeWidth="1.8" />
        <rect x="38" y="10" width="36" height="5" rx="2.5" fill="rgba(255,255,255,0.16)" />
        <rect x="14" y="28" width="84" height="54" rx="10" fill="rgba(139,92,246,0.18)" stroke="rgba(196,181,253,0.22)" />
        <circle cx="56" cy="52" r="11" fill="#8B5CF6" />
        <circle cx="56" cy="52" r="4" fill="#F8F8FC" />
        <rect x="14" y="96" width="62" height="7" rx="3.5" fill="rgba(248,248,252,0.7)" />
        <rect x="14" y="110" width="84" height="6" rx="3" fill="rgba(183,182,204,0.3)" />
        <rect x="14" y="122" width="70" height="6" rx="3" fill="rgba(183,182,204,0.22)" />
        <rect x="14" y="142" width="84" height="22" rx="11" fill="#8B5CF6" />
      </g>
    </svg>
  );
}

function SafeRideArtwork({ className }) {
  return (
    <svg viewBox="0 0 480 280" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="sr-bg" x1="0" y1="0" x2="480" y2="280" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#111024" />
          <stop offset="100%" stopColor="#090910" />
        </linearGradient>
      </defs>
      <rect width="480" height="280" fill="url(#sr-bg)" />

      {/* Subtle grid */}
      <g stroke="rgba(196,181,253,0.06)" strokeWidth="1">
        {[80, 160, 240, 320, 400].map((x) => (
          <line key={x} x1={x} y1="0" x2={x} y2="280" />
        ))}
        {[70, 140, 210].map((y) => (
          <line key={y} x1="0" y1={y} x2="480" y2={y} />
        ))}
      </g>

      {/* Route path */}
      <path
        d="M58 198 C 122 198, 134 94, 216 94 C 296 94, 304 176, 422 108"
        stroke="rgba(139,92,246,0.32)"
        strokeWidth="12"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M58 198 C 122 198, 134 94, 216 94 C 296 94, 304 176, 422 108"
        stroke="#A855F7"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeDasharray="8 6"
        fill="none"
      />

      {/* Stop nodes */}
      {[
        { x: 58, y: 198, label: 'Admin' },
        { x: 216, y: 94, label: 'Driver' },
        { x: 422, y: 108, label: 'Parent' },
      ].map((n, i) => (
        <g key={n.label} transform={`translate(${n.x}, ${n.y})`}>
          <circle r="19" fill="rgba(139,92,246,0.2)" stroke="#8B5CF6" strokeWidth="1.4" />
          <circle r="7" fill={i === 1 ? '#F8F8FC' : '#C4B5FD'} />
          <rect
            x="-32"
            y={i === 1 ? -46 : 26}
            width="64"
            height="20"
            rx="10"
            fill="rgba(16,16,26,0.9)"
            stroke="rgba(139,92,246,0.4)"
          />
          <text
            x="0"
            y={i === 1 ? -32 : 40}
            textAnchor="middle"
            fill="#E4E4F0"
            fontSize="9.5"
            fontFamily="Space Grotesk, sans-serif"
            fontWeight="600"
          >
            {n.label}
          </text>
        </g>
      ))}

      {/* Minimal shield badge */}
      <g transform="translate(310, 44)">
        <path
          d="M0 -18 L16 -12 V2 C16 12 8 19 0 23 C-8 19 -16 12 -16 2 V-12 Z"
          fill="rgba(139,92,246,0.2)"
          stroke="#C4B5FD"
          strokeWidth="1.4"
        />
        <path d="M-6 2 L-1.5 6.5 L6.5 -3" stroke="#34D399" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

function HotelMaitriArtwork({ className }) {
  return (
    <svg viewBox="0 0 480 280" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="hm-bg" x1="0" y1="0" x2="480" y2="280" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#141024" />
          <stop offset="100%" stopColor="#090910" />
        </linearGradient>
      </defs>
      <rect width="480" height="280" fill="url(#hm-bg)" />

      {/* Left: Digital menu panel */}
      <g transform="translate(56, 54)">
        <rect width="144" height="172" rx="16" fill="rgba(16,16,26,0.9)" stroke="rgba(139,92,246,0.42)" />
        <text x="18" y="28" fill="#C4B5FD" fontSize="10" fontFamily="Space Grotesk, sans-serif" fontWeight="600">
          DIGITAL MENU
        </text>
        {[46, 86, 126].map((y, idx) => (
          <g key={y} transform={`translate(18, ${y})`}>
            <rect width="108" height="28" rx="8" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.06)" />
            <circle cx="14" cy="14" r="5" fill={idx === 0 ? '#A855F7' : '#8B5CF6'} opacity="0.85" />
            <rect x="26" y="10" width={[52, 62, 44][idx]} height="7" rx="3.5" fill="rgba(248,248,252,0.55)" />
          </g>
        ))}
      </g>

      {/* Live WebSocket connector */}
      <g>
        <path d="M206 140 L274 140" stroke="#8B5CF6" strokeWidth="2" strokeDasharray="5 5" />
        <circle cx="240" cy="140" r="14" fill="rgba(139,92,246,0.22)" stroke="#A855F7" strokeWidth="1.4" />
        <path d="M233 140 L238 140 L240 133 L243 147 L245 140 L248 140" stroke="#F8F8FC" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* Right: Kitchen order queue */}
      <g transform="translate(280, 54)">
        <rect width="144" height="172" rx="16" fill="rgba(16,16,26,0.9)" stroke="rgba(168,85,247,0.42)" />
        <text x="18" y="28" fill="#C4B5FD" fontSize="10" fontFamily="Space Grotesk, sans-serif" fontWeight="600">
          KITCHEN QUEUE
        </text>
        {[46, 94].map((y, idx) => (
          <g key={y} transform={`translate(18, ${y})`}>
            <rect width="108" height="38" rx="10" fill="rgba(139,92,246,0.12)" stroke="rgba(139,92,246,0.3)" />
            <rect x="12" y="11" width="52" height="6" rx="3" fill="rgba(248,248,252,0.7)" />
            <rect x="12" y="23" width="34" height="5" rx="2.5" fill="rgba(183,182,204,0.38)" />
            <circle cx="92" cy="19" r="5" fill={idx === 0 ? '#34D399' : '#A855F7'} />
          </g>
        ))}
        <rect x="18" y="146" width="108" height="10" rx="5" fill="rgba(255,255,255,0.06)" />
        <rect x="18" y="146" width="76" height="10" rx="5" fill="#8B5CF6" />
      </g>
    </svg>
  );
}

function RoseSuppliersArtwork({ className }) {
  return (
    <svg viewBox="0 0 480 280" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="rs-bg" x1="0" y1="0" x2="480" y2="280" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#161026" />
          <stop offset="100%" stopColor="#090910" />
        </linearGradient>
        <linearGradient id="rs-area" x1="0" y1="80" x2="0" y2="220" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#A855F7" stopOpacity="0.38" />
          <stop offset="100%" stopColor="#A855F7" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="480" height="280" fill="url(#rs-bg)" />

      {/* Dashboard panel */}
      <g transform="translate(52, 46)">
        <rect width="376" height="188" rx="18" fill="rgba(12,12,20,0.88)" stroke="rgba(139,92,246,0.36)" />
        {/* Header strip */}
        <circle cx="32" cy="32" r="10" fill="rgba(168,85,247,0.22)" stroke="#A855F7" strokeWidth="1.4" />
        <circle cx="32" cy="32" r="3.5" fill="#F8F8FC" />
        <rect x="52" y="25" width="96" height="6" rx="3" fill="rgba(248,248,252,0.72)" />
        <rect x="52" y="36" width="58" height="4.5" rx="2.25" fill="rgba(183,182,204,0.35)" />

        {/* Subtle geometric chart */}
        <path
          d="M28 156 L86 132 L148 140 L212 96 L278 112 L348 74 L348 164 L28 164 Z"
          fill="url(#rs-area)"
        />
        <path
          d="M28 156 L86 132 L148 140 L212 96 L278 112 L348 74"
          stroke="#C4B5FD"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        {[
          [86, 132], [148, 140], [212, 96], [278, 112], [348, 74],
        ].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="4.5" fill="#08080D" stroke="#A855F7" strokeWidth="2" />
        ))}

        {/* Ledger ticks */}
        <line x1="28" y1="164" x2="348" y2="164" stroke="rgba(255,255,255,0.12)" strokeWidth="1.2" />
      </g>

      {/* Geometric rose petal emblem top-right */}
      <g transform="translate(384, 78)" opacity="0.88">
        <path d="M0 -14 C10 -14 14 -6 10 2 C6 10 0 14 0 14 C0 14 -6 10 -10 2 C-14 -6 -10 -14 0 -14 Z" fill="rgba(168,85,247,0.28)" stroke="#C4B5FD" strokeWidth="1.2" />
        <path d="M-8 -4 C-3 -10 6 -10 8 -2 C3 4 -4 4 -8 -4 Z" fill="rgba(139,92,246,0.55)" />
      </g>
    </svg>
  );
}

function NagarDrishtiArtwork({ className }) {
  return (
    <svg viewBox="0 0 480 280" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="nd-bg" x1="0" y1="0" x2="480" y2="280" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#121024" />
          <stop offset="100%" stopColor="#090910" />
        </linearGradient>
      </defs>
      <rect width="480" height="280" fill="url(#nd-bg)" />

      {/* Perspective smart city skyline silhouettes */}
      <g fill="rgba(139,92,246,0.12)" stroke="rgba(196,181,253,0.16)" strokeWidth="1">
        <rect x="46" y="96" width="54" height="122" rx="4" />
        <rect x="108" y="64" width="66" height="154" rx="4" />
        <rect x="186" y="108" width="58" height="110" rx="4" />
        <rect x="256" y="54" width="76" height="164" rx="4" />
        <rect x="344" y="88" width="82" height="130" rx="4" />
      </g>

      {/* Road perspective */}
      <path d="M0 248 L190 218 L290 218 L480 248 V280 H0 Z" fill="rgba(16,16,26,0.9)" />
      <line x1="240" y1="218" x2="240" y2="280" stroke="rgba(196,181,253,0.22)" strokeWidth="2" strokeDasharray="8 8" />

      {/* CV detection bounding boxes */}
      {[
        { x: 96, y: 158, w: 72, h: 48, label: 'Waste' },
        { x: 204, y: 186, w: 86, h: 44, label: 'Road' },
        { x: 320, y: 146, w: 84, h: 52, label: 'Drainage' },
      ].map((b) => (
        <g key={b.label}>
          <rect
            x={b.x}
            y={b.y}
            width={b.w}
            height={b.h}
            rx="4"
            fill="rgba(139,92,246,0.12)"
            stroke="#A855F7"
            strokeWidth="1.6"
          />
          <rect x={b.x} y={b.y - 17} width={b.label.length * 7 + 16} height="17" rx="4" fill="#8B5CF6" />
          <text
            x={b.x + 8}
            y={b.y - 5}
            fill="#F8F8FC"
            fontSize="9.5"
            fontFamily="Space Grotesk, sans-serif"
            fontWeight="600"
          >
            {b.label}
          </text>
        </g>
      ))}
    </svg>
  );
}
