/**
 * Decorative brand patterns. All are pure SVG/CSS, aria-hidden and
 * pointer-events-none, so they never affect layout, reading order or clicks.
 * Colours come from `currentColor` — set them with a text-* class.
 */

type P = { className?: string; id?: string };

/** Fine dot grid — quiet texture for light sections. */
export function DotGrid({ className = '', id = 'dots' }: P) {
  return (
    <svg aria-hidden="true" className={`pointer-events-none absolute ${className}`}>
      <defs>
        <pattern id={id} width="22" height="22" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="1.5" fill="currentColor" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

/** Thin square grid that fades out — used behind dark heroes. */
export function LineGrid({ className = '', id = 'grid' }: P) {
  return (
    <svg aria-hidden="true" className={`pointer-events-none absolute ${className}`}>
      <defs>
        <pattern id={id} width="56" height="56" patternUnits="userSpaceOnUse">
          <path d="M56 0H0v56" fill="none" stroke="currentColor" strokeWidth="1" />
        </pattern>
        <radialGradient id={`${id}-fade`} cx="70%" cy="30%" r="75%">
          <stop offset="0" stopColor="#fff" stopOpacity="1" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <mask id={`${id}-mask`}>
          <rect width="100%" height="100%" fill={`url(#${id}-fade)`} />
        </mask>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} mask={`url(#${id}-mask)`} />
    </svg>
  );
}

/** Flowing contour lines — evokes speech / sound waves. */
export function Waves({ className = '' }: P) {
  return (
    <svg aria-hidden="true" viewBox="0 0 800 400" preserveAspectRatio="none" fill="none" className={`pointer-events-none absolute ${className}`}>
      {Array.from({ length: 9 }).map((_, i) => (
        <path
          key={i}
          d={`M0 ${200 + i * 18} C 160 ${120 + i * 14}, 300 ${300 + i * 10}, 460 ${190 + i * 16} S 720 ${110 + i * 18}, 800 ${170 + i * 16}`}
          stroke="currentColor"
          strokeWidth="1"
          opacity={1 - i * 0.09}
        />
      ))}
    </svg>
  );
}

/** Concentric rings — a soft focal accent behind photos and badges. */
export function Rings({ className = '' }: P) {
  return (
    <svg aria-hidden="true" viewBox="0 0 400 400" fill="none" className={`pointer-events-none absolute ${className}`}>
      {[190, 150, 110, 70].map((r, i) => (
        <circle key={r} cx="200" cy="200" r={r} stroke="currentColor" strokeWidth="1" strokeDasharray={i % 2 ? '2 6' : undefined} />
      ))}
    </svg>
  );
}

/** Laurel branch, echoing the wreath in the academy's crest. */
export function Laurel({ className = '', flip = false }: P & { flip?: boolean }) {
  const leaves = Array.from({ length: 8 });
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 120 260"
      fill="currentColor"
      className={`pointer-events-none ${className}`}
      style={flip ? { transform: 'scaleX(-1)' } : undefined}
    >
      <path d="M92 252C40 210 22 140 40 60" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      {leaves.map((_, i) => {
        const t = i / (leaves.length - 1);
        const y = 236 - t * 172;
        const x = 84 - Math.sin(t * 1.6) * 44 - t * 6;
        const rot = -35 - t * 25;
        return (
          <g key={i} transform={`translate(${x} ${y}) rotate(${rot})`}>
            <path d="M0 0c10-14 30-18 42-12C32 2 14 8 0 0z" />
            <path d="M0 0c-4-16 4-34 16-40 2 14-4 32-16 40z" opacity=".85" />
          </g>
        );
      })}
    </svg>
  );
}

/** Blurred colour glow. */
export function Glow({ className = '' }: P) {
  return <div aria-hidden="true" className={`pointer-events-none absolute rounded-full blur-3xl ${className}`} />;
}

/** Diagonal stripe band, used as a thin accent under headings / cards. */
export function Stripes({ className = '', id = 'stripes' }: P) {
  return (
    <svg aria-hidden="true" className={`pointer-events-none absolute ${className}`}>
      <defs>
        <pattern id={id} width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="10" stroke="currentColor" strokeWidth="2" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

/** Tri-colour brand rule — blue, crimson, gold, as in the logo. */
export function BrandRule({ className = '' }: P) {
  return (
    <div aria-hidden="true" className={`flex h-1 overflow-hidden rounded-full ${className}`}>
      <span className="w-1/2 bg-brand-600" />
      <span className="w-1/4 bg-crimson-600" />
      <span className="w-1/4 bg-gold-500" />
    </div>
  );
}
