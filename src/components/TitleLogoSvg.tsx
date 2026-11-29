import React from 'react';

/**
 * Authored graphic SVG centerpiece logo for 『トクリュウ』.
 * Integrates an anonymous mask / encrypted node emblem, crimson slash ribbon,
 * bold ink outline, hard drop-shadow, and gold/cream split typography.
 */
export const TitleLogoSvg: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 540 168"
    className={className}
    role="img"
    aria-label="トクリュウ — ANONYMOUS FLUID SYNDICATE"
  >
    <defs>
      <linearGradient id="tokuryuGold" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#ffe47a" />
        <stop offset="52%" stopColor="#ffbe0b" />
        <stop offset="100%" stopColor="#d97d00" />
      </linearGradient>
      <linearGradient id="tokuryuCream" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#ffffff" />
        <stop offset="65%" stopColor="#f6f1e3" />
        <stop offset="100%" stopColor="#cfc5ae" />
      </linearGradient>
      <linearGradient id="tokuryuSlash" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#ff2a55" />
        <stop offset="70%" stopColor="#d4143c" />
        <stop offset="100%" stopColor="#ffbe0b" />
      </linearGradient>
    </defs>

    {/* Dynamic crimson diagonal slash ribbon behind wordmark */}
    <polygon
      points="12,118 526,90 508,130 2,146"
      fill="#05070b"
      opacity="0.92"
    />
    <polygon
      points="18,112 522,86 508,118 8,136"
      fill="url(#tokuryuSlash)"
      stroke="#05070b"
      strokeWidth="3.5"
    />

    {/* Thematic Emblem: Anonymous Mask + Fluid Network Nodes */}
    <g transform="translate(14, 18)">
      {/* Emblem hard shadow */}
      <polygon
        points="42,6 76,24 72,72 42,92 12,72 8,24"
        fill="#05070b"
        transform="translate(5, 6)"
      />
      {/* Shield / Mask plate */}
      <polygon
        points="42,6 76,24 72,72 42,92 12,72 8,24"
        fill="#141c2d"
        stroke="#ffbe0b"
        strokeWidth="3.5"
      />
      {/* Stylized anonymous visor eyes */}
      <polygon points="22,40 38,44 36,52 24,50" fill="#00e5c3" />
      <polygon points="62,40 46,44 48,52 60,50" fill="#ff2a55" />
      {/* Network triad lines */}
      <line x1="42" y1="18" x2="26" y2="66" stroke="#ffbe0b" strokeWidth="2" opacity="0.7" />
      <line x1="42" y1="18" x2="58" y2="66" stroke="#ffbe0b" strokeWidth="2" opacity="0.7" />
      <line x1="26" y1="66" x2="58" y2="66" stroke="#00e5c3" strokeWidth="2" opacity="0.85" />
      <circle cx="42" cy="18" r="4.5" fill="#ffbe0b" stroke="#05070b" strokeWidth="2" />
      <circle cx="26" cy="66" r="4" fill="#00e5c3" stroke="#05070b" strokeWidth="2" />
      <circle cx="58" cy="66" r="4" fill="#ff2a55" stroke="#05070b" strokeWidth="2" />
    </g>

    {/* Layered Graphic Wordmark: Hard Ink Shadow -> Thick Outline -> Split Fill */}
    <g transform="translate(106, 98) skewX(-7)">
      {/* Deep offset hard shadow */}
      <text
        x="7"
        y="8"
        fontFamily="'Dela Gothic One', 'Noto Sans JP', sans-serif"
        fontSize="74"
        fontWeight="900"
        letterSpacing="2"
        fill="#05070b"
      >
        トクリュウ
      </text>
      {/* Heavy ink stroke outline */}
      <text
        x="0"
        y="0"
        fontFamily="'Dela Gothic One', 'Noto Sans JP', sans-serif"
        fontSize="74"
        fontWeight="900"
        letterSpacing="2"
        fill="none"
        stroke="#05070b"
        strokeWidth="12"
        strokeLinejoin="round"
        paintOrder="stroke"
      >
        トクリュウ
      </text>
      {/* Main stylized split-color fill */}
      <text
        x="0"
        y="0"
        fontFamily="'Dela Gothic One', 'Noto Sans JP', sans-serif"
        fontSize="74"
        fontWeight="900"
        letterSpacing="2"
      >
        <tspan fill="url(#tokuryuCream)">トク</tspan>
        <tspan fill="url(#tokuryuGold)">リュウ</tspan>
      </text>
    </g>

    {/* Compact Stamp Seal Badge */}
    <g transform="translate(454, 16) rotate(7)">
      <rect
        x="3"
        y="3"
        width="64"
        height="26"
        fill="#05070b"
      />
      <rect
        x="0"
        y="0"
        width="64"
        height="26"
        fill="#ff2a55"
        stroke="#05070b"
        strokeWidth="2.5"
      />
      <text
        x="32"
        y="18"
        textAnchor="middle"
        fontFamily="'Noto Sans JP', sans-serif"
        fontSize="12"
        fontWeight="900"
        letterSpacing="2"
        fill="#ffffff"
      >
        匿名流動
      </text>
    </g>

    {/* Sub-caption pill integrated under slash */}
    <g transform="translate(114, 126)">
      <rect
        x="2"
        y="2"
        width="318"
        height="26"
        fill="#05070b"
      />
      <rect
        x="0"
        y="0"
        width="318"
        height="26"
        fill="#0a0f1c"
        stroke="#ffbe0b"
        strokeWidth="2"
      />
      <text
        x="159"
        y="17.5"
        textAnchor="middle"
        fontFamily="'Orbitron', 'JetBrains Mono', monospace"
        fontSize="11.5"
        fontWeight="700"
        letterSpacing="2.4"
        fill="#ffd447"
      >
        ANONYMOUS · FLUID · SYNDICATE
      </text>
    </g>
  </svg>
);
