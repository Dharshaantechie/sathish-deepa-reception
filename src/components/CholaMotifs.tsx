import React from 'react';

/**
 * Ornate Chola lotus & kalasha divider for section headings.
 */
export const CholaDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 420 44"
    fill="none"
    className={`w-64 sm:w-80 md:w-96 h-auto ${className}`}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="cholaGoldLine" x1="0" y1="0" x2="420" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#D4AF62" stopOpacity="0" />
        <stop offset="28%" stopColor="#98713C" stopOpacity="0.8" />
        <stop offset="50%" stopColor="#EED290" stopOpacity="1" />
        <stop offset="72%" stopColor="#98713C" stopOpacity="0.8" />
        <stop offset="100%" stopColor="#D4AF62" stopOpacity="0" />
      </linearGradient>
    </defs>
    {/* Horizontal temple frieze lines */}
    <path d="M10 22 H164" stroke="url(#cholaGoldLine)" strokeWidth="1.2" />
    <path d="M256 22 H410" stroke="url(#cholaGoldLine)" strokeWidth="1.2" />
    <path d="M56 18 H152" stroke="url(#cholaGoldLine)" strokeWidth="0.6" opacity="0.65" />
    <path d="M268 18 H364" stroke="url(#cholaGoldLine)" strokeWidth="0.6" opacity="0.65" />
    <path d="M56 26 H152" stroke="url(#cholaGoldLine)" strokeWidth="0.6" opacity="0.65" />
    <path d="M268 26 H364" stroke="url(#cholaGoldLine)" strokeWidth="0.6" opacity="0.65" />
    {/* Diamonds */}
    <path d="M174 22 L181 16 L188 22 L181 28 Z" fill="#98713C" stroke="#EED290" strokeWidth="0.8" />
    <path d="M232 22 L239 16 L246 22 L239 28 Z" fill="#98713C" stroke="#EED290" strokeWidth="0.8" />
    {/* Central lotus */}
    <g transform="translate(210 22)">
      <path d="M0 -15 C4 -8 6 -3 0 6 C-6 -3 -4 -8 0 -15 Z" fill="#EED290" stroke="#98713C" strokeWidth="0.8" />
      <path d="M-11 -9 C-5 -8 -1 -3 -1 6 C-8 3 -12 -2 -11 -9 Z" fill="#D4AF62" opacity="0.92" />
      <path d="M11 -9 C5 -8 1 -3 1 6 C8 3 12 -2 11 -9 Z" fill="#D4AF62" opacity="0.92" />
      <path d="M-18 -1 C-11 -2 -5 1 -2 8 C-10 9 -17 6 -18 -1 Z" fill="#98713C" opacity="0.88" />
      <path d="M18 -1 C11 -2 5 1 2 8 C10 9 17 6 18 -1 Z" fill="#98713C" opacity="0.88" />
      <path d="M-12 10 Q0 14 12 10" stroke="#EED290" strokeWidth="1.2" strokeLinecap="round" fill="none" />
      <circle cx="0" cy="-2" r="2.2" fill="#FFF3D1" />
    </g>
  </svg>
);

/**
 * Corner ornament inspired by Chola bronze repoussé borders.
 */
export const CornerOrnament: React.FC<{
  position: 'tl' | 'tr' | 'bl' | 'br';
  className?: string;
}> = ({ position, className = '' }) => {
  const transforms: Record<typeof position, string> = {
    tl: '',
    tr: 'scaleX(-1)',
    bl: 'scaleY(-1)',
    br: 'scale(-1, -1)',
  };
  const posClasses: Record<typeof position, string> = {
    tl: 'top-2.5 left-2.5',
    tr: 'top-2.5 right-2.5',
    bl: 'bottom-2.5 left-2.5',
    br: 'bottom-2.5 right-2.5',
  };
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none absolute w-10 h-10 sm:w-12 sm:h-12 ${posClasses[position]} ${className}`}
      style={{ transform: transforms[position] }}
    >
      <path d="M4 58 V12 Q4 4 12 4 H58" stroke="#D4AF62" strokeWidth="1.6" />
      <path d="M10 46 V18 Q10 10 18 10 H46" stroke="#98713C" strokeWidth="1" opacity="0.8" />
      <path d="M4 22 Q16 20 22 4" stroke="#EED290" strokeWidth="1" opacity="0.7" />
      <circle cx="14" cy="14" r="3" fill="#EED290" />
      <path d="M10 4 L14 8 L10 12 L6 8 Z" fill="#D4AF62" opacity="0.85" />
      <path d="M4 10 L8 14 L4 18 L0 14 Z" fill="#D4AF62" opacity="0.65" />
    </svg>
  );
};

/**
 * Brihadeeswarar-inspired stepped vimana silhouette backdrop (artistic inspiration, non-literal).
 */
export const BrihadeeswararSilhouette: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 1200 520"
    fill="none"
    preserveAspectRatio="xMidYMax slice"
    className={`pointer-events-none select-none ${className}`}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="vimanaGlow" x1="600" y1="40" x2="600" y2="520" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#EED290" stopOpacity="0.24" />
        <stop offset="45%" stopColor="#98713C" stopOpacity="0.16" />
        <stop offset="100%" stopColor="#350B12" stopOpacity="0.9" />
      </linearGradient>
      <linearGradient id="vimanaStroke" x1="600" y1="20" x2="600" y2="520" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#EED290" stopOpacity="0.75" />
        <stop offset="55%" stopColor="#D4AF62" stopOpacity="0.45" />
        <stop offset="100%" stopColor="#98713C" stopOpacity="0.15" />
      </linearGradient>
      <radialGradient id="haloGlow" cx="600" cy="210" r="320" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#D4AF62" stopOpacity="0.28" />
        <stop offset="55%" stopColor="#98713C" stopOpacity="0.08" />
        <stop offset="100%" stopColor="#15100D" stopOpacity="0" />
      </radialGradient>
    </defs>

    {/* Warm celestial halo behind the vimana */}
    <circle cx="600" cy="210" r="320" fill="url(#haloGlow)" />

    {/* Distant temple wall & stepped mandapam skyline */}
    <path
      d="M0 520 V455 H140 V438 H180 V455 H260 V420 H340 V445 H430 V415 H470
         L476 382 H488 L494 352 H506 L512 322 H524 L530 292 H542 L548 262 H560
         L566 232 H576 L580 198 H586
         C584 176 588 158 594 146 L597 120 L600 96 L603 120 L606 146
         C612 158 616 176 614 198 H620 L624 232 H634 L640 262 H652
         L658 292 H670 L676 322 H688 L694 352 H706 L712 382 H724
         L730 415 H770 V445 H860 V420 H940 V455 H1020 V438 H1060 V455 H1200 V520 Z"
      fill="url(#vimanaGlow)"
      stroke="url(#vimanaStroke)"
      strokeWidth="1.2"
    />

    {/* Horizontal carved tala tiers evoking the towering granite Srivimana */}
    {[
      [576, 200, 48],
      [565, 232, 70],
      [553, 262, 94],
      [541, 292, 118],
      [529, 322, 142],
      [517, 352, 166],
      [505, 382, 190],
      [485, 415, 230],
    ].map(([x, y, w], idx) => (
      <g key={idx}>
        <line x1={x} y1={y} x2={x + w} y2={y} stroke="#EED290" strokeWidth="0.9" opacity={0.62 - idx * 0.04} />
        <line
          x1={x + 6}
          y1={y + 8}
          x2={x + w - 6}
          y2={y + 8}
          stroke="#D4AF62"
          strokeWidth="0.6"
          strokeDasharray="4 7"
          opacity={0.48 - idx * 0.03}
        />
      </g>
    ))}

    {/* Side pavilion miniature shikhara outlines */}
    <path d="M278 420 L290 398 L302 420 M318 420 L330 402 L342 420" stroke="#D4AF62" strokeWidth="0.8" opacity="0.32" />
    <path d="M858 420 L870 402 L882 420 M898 420 L910 398 L922 420" stroke="#D4AF62" strokeWidth="0.8" opacity="0.32" />

    {/* Base carved plinth */}
    <line x1="0" y1="455" x2="1200" y2="455" stroke="#D4AF62" strokeWidth="0.8" opacity="0.35" />
    <line x1="0" y1="472" x2="1200" y2="472" stroke="#98713C" strokeWidth="0.7" opacity="0.28" />
    <line x1="0" y1="490" x2="1200" y2="490" stroke="#D4AF62" strokeWidth="0.5" opacity="0.2" />
  </svg>
);

/**
 * Traditional Tamil brass standing lamp (Kuthuvilakku) with subtle flickering flame.
 */
export const Kuthuvilakku: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 64 130" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="brassStem" x1="20" y1="0" x2="44" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#7C5727" />
        <stop offset="45%" stopColor="#EED290" />
        <stop offset="70%" stopColor="#D4AF62" />
        <stop offset="100%" stopColor="#65431B" />
      </linearGradient>
      <radialGradient id="lampFlameGlow" cx="32" cy="18" r="22" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFF6D2" stopOpacity="0.95" />
        <stop offset="35%" stopColor="#F6B94D" stopOpacity="0.45" />
        <stop offset="100%" stopColor="#D4AF62" stopOpacity="0" />
      </radialGradient>
    </defs>

    {/* Warm aura */}
    <g className="animate-lamp-flicker" style={{ transformOrigin: '32px 24px' }}>
      <circle cx="32" cy="18" r="22" fill="url(#lampFlameGlow)" />
      <path d="M32 4 C37 13 38 22 32 27 C26 22 27 13 32 4 Z" fill="#F8C85C" />
      <path d="M32 10 C34.8 16 35 22 32 25 C29 22 29.2 16 32 10 Z" fill="#FFF7DC" />
    </g>

    {/* Wick & top oil dish */}
    <path d="M12 31 Q32 42 52 31 L46 37 Q32 46 18 37 Z" fill="url(#brassStem)" stroke="#5A3A18" strokeWidth="0.6" />
    <path d="M16 31 Q32 27 48 31 Q32 36 16 31 Z" fill="#8C622B" />

    {/* Decorative sculpted central pillar */}
    <path
      d="M28 40 H36 L35 50 L39 56 L34 62 L35 76 L40 82 L35 88 L37 104 H27 L29 88 L24 82 L29 76 L30 62 L25 56 L29 50 Z"
      fill="url(#brassStem)"
      stroke="#4E3112"
      strokeWidth="0.6"
    />

    {/* Wide tiered lotus pedestal base */}
    <path d="M22 104 H42 L48 112 H16 Z" fill="url(#brassStem)" />
    <path d="M12 112 H52 L56 120 H8 Z" fill="url(#brassStem)" stroke="#4E3112" strokeWidth="0.6" />
    <rect x="8" y="120" width="48" height="4" rx="2" fill="#8A612A" />
  </svg>
);

/**
 * Hanging antique bronze temple bell on an ornamental chain.
 */
export const TempleBell: React.FC<{ className?: string; delayed?: boolean }> = ({
  className = '',
  delayed = false,
}) => (
  <svg
    viewBox="0 0 60 150"
    fill="none"
    className={`${delayed ? 'animate-bell-sway-delayed' : 'animate-bell-sway'} ${className}`}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="bellBronze" x1="12" y1="0" x2="48" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#5C3C1A" />
        <stop offset="35%" stopColor="#E6C275" />
        <stop offset="62%" stopColor="#B88B44" />
        <stop offset="100%" stopColor="#4A2F13" />
      </linearGradient>
    </defs>
    {/* Chain */}
    <line x1="30" y1="0" x2="30" y2="70" stroke="#D4AF62" strokeWidth="2" strokeDasharray="6 3" />
    <circle cx="30" cy="72" r="5" fill="url(#bellBronze)" stroke="#4A2F13" strokeWidth="0.8" />
    {/* Crown */}
    <path d="M22 80 Q30 72 38 80 L40 90 H20 Z" fill="url(#bellBronze)" />
    {/* Bell body */}
    <path
      d="M20 90 C17 104 16 116 8 128 H52 C44 116 43 104 40 90 Z"
      fill="url(#bellBronze)"
      stroke="#4A2F13"
      strokeWidth="0.8"
    />
    {/* Rim band */}
    <ellipse cx="30" cy="128" rx="22" ry="4.5" fill="#7D5625" stroke="#EED290" strokeWidth="0.7" />
    {/* Ornamental ring */}
    <path d="M18 106 Q30 110 42 106" stroke="#FFF0BD" strokeWidth="0.9" opacity="0.7" />
    {/* Clapper */}
    <circle cx="30" cy="136" r="4" fill="#EED290" stroke="#4A2F13" strokeWidth="0.7" />
  </svg>
);

/**
 * Slender side architectural pillar evoking Chola carved granite columns.
 */
export const CholaPillar: React.FC<{ side: 'left' | 'right'; className?: string }> = ({
  side,
  className = '',
}) => (
  <svg
    viewBox="0 0 80 600"
    preserveAspectRatio="none"
    fill="none"
    className={`pointer-events-none select-none ${className}`}
    style={side === 'right' ? { transform: 'scaleX(-1)' } : undefined}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id={`pillarGrad-${side}`} x1="0" y1="0" x2="80" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#1B0E09" />
        <stop offset="35%" stopColor="#351C14" />
        <stop offset="68%" stopColor="#26140F" />
        <stop offset="100%" stopColor="#15100D" />
      </linearGradient>
    </defs>
    {/* Shaft */}
    <rect x="0" y="0" width="58" height="600" fill={`url(#pillarGrad-${side})`} />
    <line x1="58" y1="0" x2="58" y2="600" stroke="#D4AF62" strokeWidth="1" opacity="0.32" />
    <line x1="48" y1="0" x2="48" y2="600" stroke="#98713C" strokeWidth="0.7" opacity="0.28" />
    <line x1="16" y1="0" x2="16" y2="600" stroke="#D4AF62" strokeWidth="0.6" opacity="0.2" />
    {/* Capital */}
    <path d="M0 0 H78 L66 32 H0 Z" fill="#2A140E" stroke="#D4AF62" strokeWidth="0.9" strokeOpacity="0.45" />
    <rect x="0" y="32" width="66" height="12" fill="#3C2115" stroke="#98713C" strokeWidth="0.7" strokeOpacity="0.5" />
    {/* Carved lotus bands */}
    {[110, 220, 330, 440].map((y) => (
      <g key={y} opacity="0.36">
        <rect x="4" y={y} width="54" height="14" stroke="#D4AF62" strokeWidth="0.8" fill="rgba(212,175,98,0.06)" />
        <path
          d={`M12 ${y + 7} L18 ${y + 3} L24 ${y + 7} L18 ${y + 11} Z M34 ${y + 7} L40 ${y + 3} L46 ${y + 7} L40 ${y + 11} Z`}
          fill="#D4AF62"
        />
      </g>
    ))}
    {/* Plinth */}
    <rect x="0" y="556" width="68" height="14" fill="#3C2115" stroke="#98713C" strokeWidth="0.7" strokeOpacity="0.5" />
    <path d="M0 570 H72 L80 600 H0 Z" fill="#24120C" stroke="#D4AF62" strokeWidth="0.9" strokeOpacity="0.4" />
  </svg>
);
