import { memo, useId } from 'react';

/* ------------------------------------------------------------------
   Vector art for the hero — drawn in code (no raster backgrounds) so it
   re-colours per theme via CSS variables and stays razor sharp.
------------------------------------------------------------------- */

/** Sky inside the arch: gradient, sun haze, procedural clouds, night stars. */
export const Sky = memo(function Sky() {
  const id = useId().replace(/:/g, '');
  const stars = Array.from({ length: 46 }, (_, i) => {
    const x = (i * 97.3) % 448;
    const y = (i * 53.7) % 420;
    const r = ((i * 7) % 5) / 5 + 0.45;
    return <circle key={i} cx={x} cy={y} r={r} style={{ animationDelay: `${(i % 9) * 0.6}s` }} />;
  });
  return (
    <svg className="sky" viewBox="0 0 448 700" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}sky`} x1="0.15" y1="0" x2="0.6" y2="1">
          <stop offset="0" stopColor="var(--sky-1)" />
          <stop offset="0.42" stopColor="var(--sky-2)" />
          <stop offset="0.78" stopColor="var(--sky-3)" />
          <stop offset="1" stopColor="var(--sky-4)" />
        </linearGradient>
        <radialGradient id={`${id}sun`} cx="0.92" cy="0.52" r="0.55">
          <stop offset="0" stopColor="#fff" stopOpacity="0.85" className="sky__sun-core" />
          <stop offset="0.45" stopColor="#fff" stopOpacity="0.22" className="sky__sun-mid" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <filter id={`${id}cloud`} x="-30%" y="-30%" width="160%" height="160%">
          <feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="4" seed="7" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="46" xChannelSelector="R" yChannelSelector="G" result="d" />
          <feGaussianBlur in="d" stdDeviation="2.2" />
        </filter>
        <filter id={`${id}cloudSoft`} x="-30%" y="-30%" width="160%" height="160%">
          <feTurbulence type="fractalNoise" baseFrequency="0.01" numOctaves="3" seed="2" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="70" xChannelSelector="R" yChannelSelector="G" result="d" />
          <feGaussianBlur in="d" stdDeviation="7" />
        </filter>
      </defs>
      <rect width="448" height="700" fill={`url(#${id}sky)`} />
      <g className="sky__stars" fill="#fff">{stars}</g>
      <rect width="448" height="700" fill={`url(#${id}sun)`} className="sky__sun" />
      {/* far haze band */}
      <g className="sky__clouds sky__clouds--far" filter={`url(#${id}cloudSoft)`} fill="var(--cloud)" opacity="0.45">
        <ellipse cx="420" cy="330" rx="120" ry="40" />
        <ellipse cx="300" cy="520" rx="200" ry="50" />
        <ellipse cx="80" cy="600" rx="160" ry="44" />
      </g>
      {/* puffy cumulus on the right edge, like the reference */}
      <g className="sky__clouds sky__clouds--near" filter={`url(#${id}cloud)`} fill="var(--cloud)">
        <ellipse cx="420" cy="205" rx="44" ry="22" opacity="0.95" />
        <ellipse cx="392" cy="218" rx="30" ry="15" opacity="0.9" />
        <ellipse cx="436" cy="300" rx="56" ry="26" opacity="0.92" />
        <ellipse cx="405" cy="318" rx="34" ry="16" opacity="0.85" />
        <ellipse cx="440" cy="400" rx="62" ry="30" opacity="0.88" />
        <ellipse cx="380" cy="252" rx="18" ry="9" opacity="0.75" />
        <ellipse cx="350" cy="430" rx="40" ry="16" opacity="0.7" />
        <ellipse cx="60" cy="470" rx="54" ry="20" opacity="0.55" />
      </g>
    </svg>
  );
});

/** Climbing airliner + contrail (positioned separately so it can leave the arch). */
export const Plane = memo(function Plane() {
  const id = useId().replace(/:/g, '');
  return (
    <svg className="plane" viewBox="0 0 360 110" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}trail`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.55" stopColor="#fff" stopOpacity="0.55" />
          <stop offset="1" stopColor="#fff" stopOpacity="0.95" />
        </linearGradient>
        <linearGradient id={`${id}body`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f4f5f7" />
          <stop offset="1" stopColor="#9aa1ab" />
        </linearGradient>
      </defs>
      <g className="plane__trail">
        <path d="M0 96 L268 34 L270 38 L2 98 Z" fill={`url(#${id}trail)`} />
        <path d="M14 104 L270 42 L271 44 L16 105 Z" fill={`url(#${id}trail)`} opacity="0.55" />
      </g>
      <g className="plane__move">
      <g className="plane__bob">
      <g className="plane__jet" transform="translate(268 8) rotate(-14 40 26) scale(0.8)">
        {/* fuselage */}
        <path d="M6 30c10-5 40-10 62-11 8 0 13 2 13 4s-4 4-12 5c-20 2-46 5-60 5-5 0-6-2-3-3Z" fill={`url(#${id}body)`} />
        {/* main wing */}
        <path d="M34 24 50 2c2-2 5-2 5 1l-6 22Z" fill="#c9ced6" />
        <path d="M36 31 46 48c1 2 4 2 5 0l-3-18Z" fill="#8f97a2" />
        {/* tail */}
        <path d="M10 28 4 10c0-2 3-3 4-1l12 17Z" fill="#c9ced6" />
        <path d="M8 31 2 39c-1 2 1 3 3 2l10-8Z" fill="#8f97a2" />
        <circle className="plane__light" cx="51" cy="3" r="1.6" fill="#ff5a4f" />
      </g>
      </g>
      </g>
    </svg>
  );
});

/** Four-point sparkle star. */
export const Sparkle = ({ className = '' }) => (
  <svg className={className} viewBox="0 0 40 40" aria-hidden="true">
    <path d="M20 0c1 10.5 5 17.8 20 20-15 2.2-19 9.5-20 20-1-10.5-5-17.8-20-20C15 17.8 19 10.5 20 0Z" fill="currentColor" />
  </svg>
);

/* ---------- Heritage palace (Dhaka colonial architecture) ---------- */
function Arcade({ x, y, n, w, h, gap = 4, className = 'b-win' }) {
  return Array.from({ length: n }, (_, i) => {
    const ax = x + i * (w + gap);
    const r = w / 2;
    return (
      <path
        key={i}
        className={className}
        d={`M${ax} ${y + h}V${y + r}a${r} ${r} 0 0 1 ${w} 0V${y + h}Z`}
      />
    );
  });
}

function Columns({ x, y, n, step, h }) {
  return Array.from({ length: n }, (_, i) => (
    <rect key={i} className="b-col" x={x + i * step} y={y} width="3" height={h} />
  ));
}

function Tree({ cx, cy, s = 1, seed = 0 }) {
  const blobs = Array.from({ length: 16 }, (_, i) => {
    const a = (i / 16) * Math.PI * 2 + seed;
    const rr = 26 + ((i * 13 + seed * 7) % 17);
    return (
      <circle key={i} cx={cx + Math.cos(a) * rr * 1.25 * s} cy={cy + Math.sin(a) * rr * 0.9 * s} r={(18 + ((i * 5) % 11)) * s} />
    );
  });
  return (
    <g className="b-tree">
      <path className="b-trunk" d={`M${cx - 3 * s} ${cy + 90 * s}L${cx - 1.5 * s} ${cy}L${cx + 2 * s} ${cy}L${cx + 4 * s} ${cy + 90 * s}Z`} />
      <path className="b-branch" d={`M${cx} ${cy + 30 * s}C${cx - 20 * s} ${cy} ${cx - 36 * s} ${cy - 10 * s} ${cx - 46 * s} ${cy - 30 * s}M${cx} ${cy + 20 * s}C${cx + 18 * s} ${cy - 4 * s} ${cx + 30 * s} ${cy - 22 * s} ${cx + 40 * s} ${cy - 40 * s}M${cx} ${cy}C${cx - 4 * s} ${cy - 24 * s} ${cx + 4 * s} ${cy - 40 * s} ${cx} ${cy - 56 * s}`} />
      <g className="b-leaves">{blobs}</g>
    </g>
  );
}

export const Building = memo(function Building() {
  const id = useId().replace(/:/g, '');
  return (
    <svg className="building" viewBox="0 0 520 400" preserveAspectRatio="xMinYMax meet" aria-hidden="true">
      <defs>
        <filter id={`${id}leaf`} x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.09" numOctaves="2" seed="4" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="10" />
        </filter>
        <linearGradient id={`${id}fadeX`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0.25" />
          <stop offset="0.35" stopColor="#fff" stopOpacity="1" />
        </linearGradient>
        <linearGradient id={`${id}fadeY`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#000" stopOpacity="0" />
          <stop offset="0.18" stopColor="#fff" stopOpacity="1" />
          <stop offset="0.82" stopColor="#fff" stopOpacity="0.9" />
          <stop offset="1" stopColor="#fff" stopOpacity="0.15" />
        </linearGradient>
        <mask id={`${id}mask`}>
          <rect width="520" height="400" fill={`url(#${id}fadeY)`} />
        </mask>
      </defs>
      <g mask={`url(#${id}mask)`}>
        {/* background trees */}
        <g filter={`url(#${id}leaf)`}>
          <Tree cx={215} cy={70} s={1.05} seed={1} />
          <Tree cx={372} cy={150} s={0.75} seed={2} />
          <Tree cx={490} cy={170} s={0.85} seed={3} />
        </g>

        {/* --- left pavilion with mansard roof and spire --- */}
        <g className="b-mass">
          <path className="b-roof" d="M8 168 26 96h88l18 72Z" />
          <path className="b-roof-line" d="M30 110h80M24 128h92M18 146h104" />
          <path className="b-dome" d="M50 96c0-22 9-34 20-40 11 6 20 18 20 40Z" />
          <path className="b-spire" d="M69 56V16h2v40Z" />
          <circle className="b-dome" cx="70" cy="14" r="3" />
          <rect className="b-wall" x="12" y="168" width="118" height="232" />
          <rect className="b-cornice" x="4" y="164" width="134" height="7" rx="1" />
          <rect className="b-cornice" x="8" y="262" width="126" height="5" />
          <Arcade x={22} y={186} n={3} w={26} h={60} gap={8} />
          <Arcade x={22} y={282} n={3} w={26} h={74} gap={8} />
          <rect className="b-base" x="8" y="372" width="126" height="28" />
        </g>

        {/* --- main wing --- */}
        <g className="b-mass">
          <rect className="b-wall" x="130" y="196" width="390" height="204" />
          <rect className="b-cornice" x="126" y="190" width="394" height="8" />
          <path className="b-balustrade" d="M130 182h390" />
          <Columns x={134} y={176} n={39} step={10} h={14} />
          <rect className="b-cornice" x="130" y="288" width="390" height="6" />
          <Arcade x={142} y={212} n={9} w={30} h={64} gap={12} />
          <Arcade x={142} y={306} n={9} w={30} h={72} gap={12} />
          <Columns x={138} y={206} n={10} step={42} h={82} />
          <rect className="b-base" x="126" y="384" width="394" height="16" />
        </g>

        {/* --- right turret --- */}
        <g className="b-mass">
          <path className="b-roof" d="M404 196 420 120h28l16 76Z" />
          <path className="b-spire" d="M433 120V86h2v34Z" />
          <rect className="b-wall" x="406" y="196" width="56" height="204" />
          <Arcade x={416} y={214} n={2} w={14} h={50} gap={8} />
        </g>
      </g>
    </svg>
  );
});

/** Navy sash that sweeps across the lower-right of the portrait. */
export const Sash = memo(function Sash() {
  const id = useId().replace(/:/g, '');
  return (
    <svg className="sash" viewBox="0 0 420 260" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}s`} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="var(--sash)" stopOpacity="0.96" />
          <stop offset="1" stopColor="var(--sash)" stopOpacity="1" />
        </linearGradient>
      </defs>
      <path d="M0 260 L300 12 C318 -2 336 -2 348 14 C392 72 414 160 420 260 Z" fill={`url(#${id}s)`} />
    </svg>
  );
});
