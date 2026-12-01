import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * React Bits <CountUp/> — ported from its motion/react spring to GSAP so the
 * whole site runs on one animation engine. Same props surface (from, to,
 * duration, separator, direction, onEnd) plus decimals/suffix/prefix.
 */
export default function CountUp({
  to,
  from = 0,
  direction = 'up',
  delay = 0,
  duration = 2,
  decimals,
  separator = '',
  prefix = '',
  suffix = '',
  className = '',
  startWhen = true,
  onStart,
  onEnd
}) {
  const ref = useRef(null);
  const places =
    decimals ?? Math.max(...[from, to].map(n => (String(n).split('.')[1] || '').length));

  useEffect(() => {
    const el = ref.current;
    if (!el || !startWhen) return undefined;
    const start = direction === 'down' ? to : from;
    const end = direction === 'down' ? from : to;
    const fmt = v => {
      const fixed = Number(v).toFixed(places);
      const [i, d] = fixed.split('.');
      const withSep = separator ? i.replace(/\B(?=(\d{3})+(?!\d))/g, separator) : i;
      return `${prefix}${d ? `${withSep}.${d}` : withSep}${suffix}`;
    };
    el.textContent = fmt(start);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.textContent = fmt(end);
      return undefined;
    }
    const state = { v: start };
    const tween = gsap.to(state, {
      v: end,
      duration,
      delay,
      ease: 'expo.out',
      paused: true,
      onStart,
      onUpdate: () => {
        el.textContent = fmt(state.v);
      },
      onComplete: onEnd
    });
    const st = ScrollTrigger.create({ trigger: el, start: 'top 88%', once: true, onEnter: () => tween.play() });
    return () => {
      st.kill();
      tween.kill();
    };
  }, [to, from, direction, delay, duration, places, separator, prefix, suffix, startWhen, onStart, onEnd]);

  return <span ref={ref} className={className} style={{ fontVariantNumeric: 'tabular-nums' }} />;
}
