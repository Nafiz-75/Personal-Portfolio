import { useId } from 'react';
import { scrollToTarget } from '../../lib/scroll';
import './ui.css';

/** The folded-ribbon "N" monogram from the hero reference. */
export function LogoMark({ className = '' }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg className={`logo-mark ${className}`} viewBox="0 0 56 48" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}a`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2f86f0" />
          <stop offset="1" stopColor="#0d2c5a" />
        </linearGradient>
        <linearGradient id={`${id}b`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0b1f3f" />
          <stop offset="0.55" stopColor="#174f97" />
          <stop offset="1" stopColor="#3a95ff" />
        </linearGradient>
        <linearGradient id={`${id}c`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#2f86f0" />
          <stop offset="1" stopColor="#0d2c5a" />
        </linearGradient>
      </defs>
      {/* left stem with a curled top */}
      <path d="M3 44V14C3 7.5 7.4 3.2 13.6 4.3L18 5.2V44l-7.6 2.6C6.3 48 3 46.4 3 44Z" fill={`url(#${id}a)`} />
      {/* diagonal ribbon */}
      <path d="M13 6.2 22.4 4l21 34.6-8.8 3.6L13 6.2Z" fill={`url(#${id}b)`} />
      {/* right stem with a curled foot */}
      <path d="M53 4v30c0 6.5-4.4 10.8-10.6 9.7L38 42.8V4l7.6-2.6C49.7 0 53 1.6 53 4Z" fill={`url(#${id}c)`} />
    </svg>
  );
}

export default function Logo({ className = '' }) {
  return (
    <a
      href="#top"
      className={`logo ${className}`}
      aria-label="Nafiz Imtiaz — back to top"
      data-cursor="Top"
      onClick={e => {
        e.preventDefault();
        scrollToTarget(0);
      }}
    >
      <LogoMark />
      <span className="logo-name">Nafiz Imtiaz</span>
    </a>
  );
}
