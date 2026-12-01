/* Small stroke icon set — 24px grid, 1.6 stroke, inherits currentColor. */
const base = {
  width: 24,
  height: 24,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true
};

export const ArrowRight = p => (
  <svg {...base} {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);
export const ArrowUpRight = p => (
  <svg {...base} {...p}>
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);
export const ArrowDown = p => (
  <svg {...base} {...p}>
    <path d="M12 5v14M6 13l6 6 6-6" />
  </svg>
);
export const Home = p => (
  <svg {...base} {...p}>
    <path d="M4 10.5 12 4l8 6.5V19a1 1 0 0 1-1 1h-4.5v-5.5h-5V20H5a1 1 0 0 1-1-1v-8.5Z" />
  </svg>
);
export const Sun = p => (
  <svg {...base} {...p}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </svg>
);
export const Moon = p => (
  <svg {...base} {...p}>
    <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
  </svg>
);
export const Copy = p => (
  <svg {...base} {...p}>
    <rect x="9" y="9" width="11" height="11" rx="2.5" />
    <path d="M5 15V6a2 2 0 0 1 2-2h8" />
  </svg>
);
export const Check = p => (
  <svg {...base} {...p}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
);
export const Download = p => (
  <svg {...base} {...p}>
    <path d="M12 4v11M7 10.5l5 5 5-5M5 20h14" />
  </svg>
);
export const Behance = p => (
  <svg {...base} strokeWidth={0} fill="currentColor" {...p}>
    <path d="M8.2 11.4c.9-.4 1.5-1.2 1.5-2.4C9.7 6.8 8 6 6 6H1.5v12H6.2c2.2 0 4.1-1 4.1-3.4 0-1.5-.8-2.7-2.1-3.2ZM3.8 8h2c.8 0 1.6.2 1.6 1.2s-.6 1.3-1.5 1.3H3.8V8Zm2.2 8H3.8v-3.2h2.3c1 0 1.8.4 1.8 1.6 0 1.2-.8 1.6-1.9 1.6ZM17.6 9c-2.7 0-4.5 2-4.5 4.6 0 2.7 1.7 4.6 4.5 4.6 2.1 0 3.5-1 4.1-3h-2.2c-.2.7-1 1.1-1.8 1.1-1.3 0-2.1-.8-2.1-2.1h6.3c.2-2.7-1.3-5.2-4.3-5.2Zm-2 3.7c.1-1.1.8-1.8 1.9-1.8 1.2 0 1.7.7 1.8 1.8h-3.7ZM15 6.6h5v1.3h-5V6.6Z" />
  </svg>
);
export const Github = p => (
  <svg {...base} strokeWidth={0} fill="currentColor" {...p}>
    <path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.8c-2.8.6-3.4-1.2-3.4-1.2-.4-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.6 2.4 1.1 3 .9.1-.7.4-1.1.6-1.4-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 0 1 5 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.3 4.7-4.6 5 .4.3.7.9.7 1.9V21c0 .3.2.6.7.5A10 10 0 0 0 12 2Z" />
  </svg>
);
export const Figma = p => (
  <svg {...base} {...p}>
    <path d="M9 3h3v6H9a3 3 0 0 1 0-6ZM12 3h3a3 3 0 0 1 0 6h-3V3ZM9 9h3v6H9a3 3 0 0 1 0-6ZM12 12a3 3 0 1 1 6 0 3 3 0 0 1-6 0ZM9 15h3v3a3 3 0 1 1-3-3Z" />
  </svg>
);
export const Sparkle = p => (
  <svg viewBox="0 0 40 40" aria-hidden="true" {...p}>
    <path d="M20 0c1 10.5 5 17.8 20 20-15 2.2-19 9.5-20 20-1-10.5-5-17.8-20-20C15 17.8 19 10.5 20 0Z" fill="currentColor" />
  </svg>
);
