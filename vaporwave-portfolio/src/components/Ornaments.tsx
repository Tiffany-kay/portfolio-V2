import React from 'react';

type P = { className?: string };
const f = (n: number) => Math.round(n * 100) / 100;

/** Four-point star */
export const FourStar = ({ className = '' }: P) => (
  <svg viewBox="0 0 40 40" className={`stroke-art ${className}`} aria-hidden="true">
    <path d="M20 2 C21.5 14 26 18.5 38 20 C26 21.5 21.5 26 20 38 C18.5 26 14 21.5 2 20 C14 18.5 18.5 14 20 2Z" />
  </svg>
);

/** Row of moon phases */
export const MoonPhases = ({ className = '', lit }: P & { lit?: number }) => (
  <svg viewBox="0 0 280 30" className={`stroke-art ${className}`} aria-hidden="true">
    {[0, 1, 2, 3, 4].map((i) => {
      const cx = 15 + i * 62.5;
      return (
        <g key={i}>
          <circle cx={cx} cy="15" r="11" />
          {lit !== undefined && <circle cx={cx} cy="15" r="11" fill="currentColor" style={{ opacity: i < lit ? 0.9 : 0, transition: 'opacity 0.6s ease' }} />}
          {lit === undefined && i === 1 && <path d={`M${cx} 4 A11 11 0 0 1 ${cx} 26 A6 11 0 0 0 ${cx} 4`} fill="currentColor" />}
          {lit === undefined && i === 2 && <path d={`M${cx} 4 A11 11 0 0 1 ${cx} 26Z`} fill="currentColor" />}
          {lit === undefined && i === 3 && <path d={`M${cx} 4 A11 11 0 0 1 ${cx} 26 A6 11 0 0 1 ${cx} 4`} fill="currentColor" />}
          {lit === undefined && i === 4 && <circle cx={cx} cy="15" r="11" fill="currentColor" />}
        </g>
      );
    })}
  </svg>
);

/** Fine-line moth */
export const Moth = ({ className = '' }: P) => (
  <svg viewBox="0 0 200 160" className={`stroke-art ${className}`} aria-hidden="true">
    <path d="M100 52 C100 70 100 110 100 138" />
    <ellipse cx="100" cy="86" rx="3.5" ry="22" />
    <path d="M97 40 C90 26 82 18 72 12 M103 40 C110 26 118 18 128 12" />
    <path d="M96 62 C70 20 24 22 8 44 C16 62 38 74 62 76 C44 82 30 96 34 112 C54 122 80 108 94 90" />
    <path d="M104 62 C130 20 176 22 192 44 C184 62 162 74 138 76 C156 82 170 96 166 112 C146 122 120 108 106 90" />
    <path d="M94 90 C84 112 80 128 86 146 C94 138 98 122 100 108" />
    <path d="M106 90 C116 112 120 128 114 146 C106 138 102 122 100 108" />
    <circle cx="52" cy="52" r="6" /><circle cx="148" cy="52" r="6" />
    <circle cx="52" cy="52" r="2" /><circle cx="148" cy="52" r="2" />
    <path d="M30 46 C46 56 66 64 90 70 M170 46 C154 56 134 64 110 70" />
  </svg>
);

/** Circular sunburst seal with text ring */
export const SunburstSeal = ({ className = '', label = 'PORTFOLIO · MMXXIV · ' }: P & { label?: string }) => (
  <svg viewBox="0 0 200 200" className={`stroke-art ${className}`} aria-hidden="true">
    <defs>
      <path id="seal-ring" d="M100 100 m-78 0 a78 78 0 1 1 156 0 a78 78 0 1 1 -156 0" />
    </defs>
    <circle cx="100" cy="100" r="96" />
    <circle cx="100" cy="100" r="62" />
    {Array.from({ length: 24 }).map((_, i) => {
      const a = (i * Math.PI * 2) / 24;
      const r1 = 24, r2 = i % 2 ? 46 : 58;
      return <line key={i} x1={f(100 + Math.cos(a) * r1)} y1={f(100 + Math.sin(a) * r1)} x2={f(100 + Math.cos(a) * r2)} y2={f(100 + Math.sin(a) * r2)} />;
    })}
    <circle cx="100" cy="100" r="14" />
    <text fontSize="11" letterSpacing="5" fill="currentColor" stroke="none" fontFamily="Jost, sans-serif">
      <textPath href="#seal-ring" startOffset="0">{label.repeat(3)}</textPath>
    </text>
  </svg>
);

/** Orbital rings with small bodies */
export const OrbitalRings = ({ className = '' }: P) => (
  <svg viewBox="0 0 400 400" className={`stroke-art ${className}`} aria-hidden="true">
    <circle cx="200" cy="200" r="190" />
    <ellipse cx="200" cy="200" rx="190" ry="70" transform="rotate(-24 200 200)" />
    <ellipse cx="200" cy="200" rx="150" ry="150" strokeDasharray="2 7" />
    <circle cx="200" cy="200" r="104" />
    <circle cx="48" cy="262" r="5" fill="currentColor" />
    <circle cx="352" cy="138" r="3" fill="currentColor" />
    <circle cx="200" cy="10" r="4" />
  </svg>
);

/** Vintage botanical sprig */
export const Sprig = ({ className = '' }: P) => (
  <svg viewBox="0 0 120 320" className={`stroke-art ${className}`} aria-hidden="true">
    <path d="M60 318 C58 250 62 180 58 20" />
    {[0, 1, 2, 3, 4, 5].map((i) => {
      const y = 280 - i * 42;
      const w = 34 - i * 2;
      return (
        <g key={i}>
          <path d={`M${60 - 1} ${y} C${60 - w} ${y - 6} ${60 - w - 6} ${y - 28} ${60 - 4} ${y - 30} C${60 - 8} ${y - 18} ${60 - 8} ${y - 8} ${59} ${y}`} />
          <path d={`M${59} ${y - 2} L${60 - w + 6} ${y - 22}`} />
          <path d={`M${61} ${y - 20} C${60 + w} ${y - 26} ${60 + w + 6} ${y - 48} ${60 + 4} ${y - 50} C${60 + 8} ${y - 38} ${60 + 8} ${y - 28} ${61} ${y - 20}`} />
          <path d={`M${61} ${y - 22} L${60 + w - 6} ${y - 42}`} />
        </g>
      );
    })}
    <circle cx="58" cy="14" r="5" />
    <path d="M58 9 L58 3 M53 14 L47 14 M63 14 L69 14" />
  </svg>
);

/** Wildflower */
export const Wildflower = ({ className = '' }: P) => (
  <svg viewBox="0 0 120 200" className={`stroke-art ${className}`} aria-hidden="true">
    <path d="M60 198 C56 150 66 110 60 70" />
    <path d="M60 150 C40 144 28 128 26 110 C44 114 56 128 60 150Z" />
    <path d="M62 128 C80 122 92 108 94 90 C76 94 64 108 62 128Z" />
    {Array.from({ length: 8 }).map((_, i) => (
      <ellipse key={i} cx="60" cy="38" rx="6" ry="24" transform={`rotate(${i * 45} 60 62)`} />
    ))}
    <circle cx="60" cy="62" r="7" />
  </svg>
);

/** Warped topographic accent */
export const Topo = ({ className = '' }: P) => (
  <svg viewBox="0 0 600 300" className={`stroke-art ${className}`} aria-hidden="true">
    {Array.from({ length: 9 }).map((_, i) => {
      const k = i * 14;
      return (
        <path key={i} d={`M${40 + k} 150 C${60 + k} ${40 + k * 0.4} ${220 + k} ${20 + k * 0.5} ${320} ${60 + k * 0.8} S${560 - k} ${120} ${560 - k * 1.1} ${170} S${420 - k} ${290 - k * 0.5} ${260} ${270 - k * 0.6} S${24 + k} ${240 - k * 0.3} ${40 + k} 150Z`} />
      );
    })}
  </svg>
);

/** Keyhole glyph */
export const Keyhole = ({ className = '' }: P) => (
  <svg viewBox="0 0 40 60" className={`stroke-art ${className}`} aria-hidden="true">
    <path d="M20 2 C9 2 2 10 2 20 C2 28 7 33 13 36 L8 58 L32 58 L27 36 C33 33 38 28 38 20 C38 10 31 2 20 2Z" />
    <circle cx="20" cy="20" r="5" />
  </svg>
);
