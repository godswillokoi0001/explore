'use client';

export type HardwareVisualVariant = 'doorbell' | 'street-light' | 'fire-ball';

interface HardwareVisualProps {
  variant: HardwareVisualVariant;
  alt: string;
  className?: string;
}

export function HardwareVisual({ variant, alt, className = '' }: HardwareVisualProps) {
  if (variant === 'doorbell') {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative w-full h-full flex items-center justify-center bg-[#090807] overflow-hidden ${className}`}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 60% 45%, rgba(213, 69, 15, 0.22) 0%, rgba(9, 8, 7, 0) 68%)',
          }}
        />
        <svg
          viewBox="0 0 320 240"
          className="relative z-10 w-full h-full max-w-[260px] max-h-[210px]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="db-body" x1="100" y1="20" x2="220" y2="220" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#2B2825" />
              <stop offset="55%" stopColor="#161412" />
              <stop offset="100%" stopColor="#0D0C0B" />
            </linearGradient>
            <linearGradient id="db-rim" x1="215" y1="24" x2="105" y2="216" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F69070" stopOpacity="0.85" />
              <stop offset="45%" stopColor="#D5450F" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#2B2825" stopOpacity="0.4" />
            </linearGradient>
            <radialGradient id="db-lens" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#3B3532" />
              <stop offset="40%" stopColor="#0D0C0B" />
              <stop offset="78%" stopColor="#1E1C1A" />
              <stop offset="100%" stopColor="#070605" />
            </radialGradient>
            <radialGradient id="db-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#F69070" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#D5450F" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Subtle ambient mounting shadow */}
          <ellipse cx="160" cy="222" rx="68" ry="8" fill="#000000" opacity="0.65" />

          {/* Backplate bezel */}
          <rect x="110" y="18" width="100" height="202" rx="14" fill="#0F0E0D" stroke="#2B2825" strokeWidth="1.5" />

          {/* Main brushed aluminum chassis */}
          <rect x="116" y="24" width="88" height="190" rx="10" fill="url(#db-body)" stroke="url(#db-rim)" strokeWidth="1.5" />

          {/* Upper glass optics module */}
          <rect x="124" y="34" width="72" height="86" rx="6" fill="#0B0A09" stroke="#262320" strokeWidth="1" />

          {/* Wide-angle lens housing */}
          <circle cx="160" cy="72" r="24" fill="#171513" stroke="#36322E" strokeWidth="1.5" />
          <circle cx="160" cy="72" r="18" fill="url(#db-lens)" stroke="#24211E" strokeWidth="1" />
          <circle cx="160" cy="72" r="9" fill="#0A0908" stroke="#4D4742" strokeWidth="0.75" />
          <circle cx="155" cy="67" r="3" fill="#F69070" opacity="0.55" />
          <circle cx="165" cy="77" r="1.5" fill="#FFFFFF" opacity="0.4" />

          {/* IR sensors & PIR motion bar */}
          <circle cx="136" cy="46" r="2.2" fill="#E8531E" opacity="0.85" />
          <circle cx="184" cy="46" r="2.2" fill="#3D3834" />
          <rect x="142" y="106" width="36" height="5" rx="2.5" fill="#1E1C1A" />

          {/* Speaker micro-perforation grille */}
          <g fill="#45403C">
            <circle cx="142" cy="132" r="1.2" />
            <circle cx="148" cy="132" r="1.2" />
            <circle cx="154" cy="132" r="1.2" />
            <circle cx="160" cy="132" r="1.2" />
            <circle cx="166" cy="132" r="1.2" />
            <circle cx="172" cy="132" r="1.2" />
            <circle cx="178" cy="132" r="1.2" />
            <circle cx="145" cy="138" r="1.2" />
            <circle cx="151" cy="138" r="1.2" />
            <circle cx="157" cy="138" r="1.2" />
            <circle cx="163" cy="138" r="1.2" />
            <circle cx="169" cy="138" r="1.2" />
            <circle cx="175" cy="138" r="1.2" />
          </g>

          {/* Illuminated copper call button */}
          <circle cx="160" cy="176" r="26" fill="url(#db-glow)" />
          <circle cx="160" cy="176" r="18" fill="#131210" stroke="#E8531E" strokeWidth="2.2" />
          <circle cx="160" cy="176" r="13" fill="#1C1917" stroke="#F69070" strokeWidth="0.75" strokeOpacity="0.6" />
          {/* Bell glyph inside button */}
          <path
            d="M160 169.5C157.5 169.5 155.8 171.3 155.8 173.8V177.2L154.5 178.8H165.5L164.2 177.2V173.8C164.2 171.3 162.5 169.5 160 169.5ZM158.6 180.2C158.9 181 159.4 181.5 160 181.5C160.6 181.5 161.1 181 161.4 180.2H158.6Z"
            fill="#F69070"
          />
        </svg>
      </div>
    );
  }

  if (variant === 'street-light') {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative w-full h-full flex items-center justify-center bg-[#090807] overflow-hidden ${className}`}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 70% 55% at 48% 68%, rgba(246, 144, 112, 0.24) 0%, rgba(213, 69, 15, 0.08) 48%, rgba(9, 8, 7, 0) 76%)',
          }}
        />
        <svg
          viewBox="0 0 360 240"
          className="relative z-10 w-full h-full max-w-[320px] max-h-[215px]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="sl-beam" x1="150" y1="115" x2="110" y2="235" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F69070" stopOpacity="0.45" />
              <stop offset="55%" stopColor="#E8531E" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#090807" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="sl-housing" x1="70" y1="68" x2="275" y2="112" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#2B2825" />
              <stop offset="55%" stopColor="#1A1816" />
              <stop offset="100%" stopColor="#0E0D0C" />
            </linearGradient>
            <linearGradient id="sl-pole" x1="286" y1="60" x2="312" y2="240" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#3B3733" />
              <stop offset="50%" stopColor="#1C1A18" />
              <stop offset="100%" stopColor="#0D0C0B" />
            </linearGradient>
            <linearGradient id="sl-panel" x1="88" y1="54" x2="255" y2="80" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#1F1D1B" />
              <stop offset="50%" stopColor="#121110" />
              <stop offset="100%" stopColor="#26211E" />
            </linearGradient>
          </defs>

          {/* Warm downward dusk-to-dawn light cone */}
          <polygon points="82,110 218,116 260,238 22,238" fill="url(#sl-beam)" />

          {/* Mounting mast pole */}
          <rect x="292" y="76" width="14" height="164" fill="url(#sl-pole)" />
          <line x1="294" y1="76" x2="294" y2="240" stroke="#F69070" strokeOpacity="0.3" strokeWidth="1" />

          {/* Cantilever mounting bracket */}
          <path d="M292 92 L248 92 L248 106 L292 106 Z" fill="#181614" stroke="#36322E" strokeWidth="1.2" />
          <circle cx="268" cy="99" r="2.5" fill="#E8531E" />
          <circle cx="282" cy="99" r="2.5" fill="#6E6A67" />

          {/* Top integrated solar photovoltaic array */}
          <polygon points="82,66 254,74 242,88 68,80" fill="url(#sl-panel)" stroke="#F69070" strokeOpacity="0.55" strokeWidth="1.2" />
          <line x1="118" y1="68" x2="105" y2="82" stroke="#3A3632" strokeWidth="1" />
          <line x1="154" y1="70" x2="141" y2="84" stroke="#3A3632" strokeWidth="1" />
          <line x1="190" y1="72" x2="177" y2="86" stroke="#3A3632" strokeWidth="1" />
          <line x1="226" y1="73" x2="213" y2="87" stroke="#3A3632" strokeWidth="1" />

          {/* Die-cast aluminum luminaire body */}
          <path
            d="M66 80 L256 88 L250 112 L74 106 Z"
            fill="url(#sl-housing)"
            stroke="#3B3733"
            strokeWidth="1.5"
          />
          {/* Cooling heatsink ribs */}
          <line x1="94" y1="90" x2="236" y2="96" stroke="#2D2A26" strokeWidth="2" />
          <line x1="92" y1="96" x2="234" y2="102" stroke="#2D2A26" strokeWidth="2" />

          {/* High-output LED optic modules */}
          <polygon points="86,106 146,108 142,115 90,113" fill="#F69070" />
          <polygon points="156,109 216,111 212,118 160,116" fill="#F69070" />
          {/* PIR motion sensor dome */}
          <circle cx="232" cy="113" r="4" fill="#E8531E" stroke="#F69070" strokeWidth="0.8" />

          {/* Ground reflection horizon */}
          <line x1="36" y1="228" x2="324" y2="228" stroke="#2B2825" strokeWidth="1" />
          <ellipse cx="145" cy="228" rx="95" ry="5" fill="#E8531E" opacity="0.22" />
        </svg>
      </div>
    );
  }

  // fire-ball
  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative w-full h-full flex items-center justify-center bg-[#090807] overflow-hidden ${className}`}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 52% 48%, rgba(213, 69, 15, 0.28) 0%, rgba(186, 26, 26, 0.08) 42%, rgba(9, 8, 7, 0) 70%)',
        }}
      />
      <svg
        viewBox="0 0 320 240"
        className="relative z-10 w-full h-full max-w-[260px] max-h-[210px]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="fb-sphere" cx="38%" cy="32%" r="68%">
            <stop offset="0%" stopColor="#F69070" />
            <stop offset="22%" stopColor="#E8531E" />
            <stop offset="58%" stopColor="#B82A12" />
            <stop offset="88%" stopColor="#5C1308" />
            <stop offset="100%" stopColor="#260704" />
          </radialGradient>
          <linearGradient id="fb-cradle" x1="90" y1="158" x2="230" y2="215" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#3B3733" />
            <stop offset="50%" stopColor="#1B1917" />
            <stop offset="100%" stopColor="#0E0D0C" />
          </linearGradient>
        </defs>

        {/* Ground shadow */}
        <ellipse cx="160" cy="216" rx="74" ry="10" fill="#000000" opacity="0.72" />

        {/* Steel wire mounting cradle back ring */}
        <path d="M104 176 Q160 198 216 176" stroke="#36322E" strokeWidth="5" strokeLinecap="round" />

        {/* Automatic fire extinguisher sphere */}
        <circle cx="160" cy="112" r="72" fill="url(#fb-sphere)" />

        {/* Crossed thermal activation fuse bands */}
        <path
          d="M90 100 Q160 132 230 100"
          stroke="#181513"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M90 100 Q160 132 230 100"
          stroke="#F69070"
          strokeWidth="1.2"
          strokeDasharray="6 6"
          opacity="0.8"
        />
        <path
          d="M150 41 Q172 112 150 183"
          stroke="#181513"
          strokeWidth="5.5"
          strokeLinecap="round"
        />

        {/* Specular studio highlight */}
        <ellipse
          cx="134"
          cy="78"
          rx="22"
          ry="11"
          transform="rotate(-26 134 78)"
          fill="#FFFFFF"
          opacity="0.22"
        />

        {/* Center thermal sensor badge */}
        <circle cx="160" cy="114" r="17" fill="#141210" stroke="#F69070" strokeWidth="1.5" />
        <path
          d="M160 103 C163 108 167 111 167 116 C167 120 164 123 160 123 C156 123 153 120 153 116 C153 112 156 110 157 107 C158 109 159 110 160 103 Z"
          fill="#E8531E"
        />

        {/* Matte black wall/shelf mounting bracket */}
        <path
          d="M108 168 L122 206 L198 206 L212 168"
          stroke="url(#fb-cradle)"
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="116" y="202" width="88" height="9" rx="2" fill="#1A1816" stroke="#36322E" strokeWidth="1.2" />
      </svg>
    </div>
  );
}
