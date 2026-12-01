import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
gsap.config({ nullTargetWarn: false });

/**
 * One Lenis instance drives the whole page and is ticked by GSAP's ticker,
 * so ScrollTrigger, React Bits scroll components and the Three.js scene all
 * read the same, already-smoothed scroll position on the same frame.
 */
let lenis = null;
const velocityListeners = new Set();

export function initSmoothScroll() {
  if (lenis) return lenis;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  lenis = new Lenis({
    duration: 1.15,
    easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: !reduce,
    wheelMultiplier: 0.95,
    touchMultiplier: 1.4,
    autoRaf: false
  });

  lenis.on('scroll', e => {
    ScrollTrigger.update();
    velocityListeners.forEach(fn => fn(e.velocity, e));
  });

  gsap.ticker.add(time => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
  if (import.meta.env.DEV) window.__lenis = lenis;

  // Late-loading images / fonts change section heights: keep triggers honest.
  let lastH = 0;
  let t;
  const ro = new ResizeObserver(entries => {
    const h = entries[0].contentRect.height;
    if (Math.abs(h - lastH) < 2) return;
    lastH = h;
    clearTimeout(t);
    t = setTimeout(() => ScrollTrigger.refresh(), 250);
  });
  const main = document.getElementById('main');
  if (main) ro.observe(main);
  window.addEventListener('load', () => ScrollTrigger.refresh());
  return lenis;
}

export const getLenis = () => lenis;

export function onScrollVelocity(fn) {
  velocityListeners.add(fn);
  return () => velocityListeners.delete(fn);
}

export function scrollToTarget(target, opts = {}) {
  const el = typeof target === 'string' ? document.querySelector(target) : target;
  if (!el && target !== 0) return;
  if (lenis) {
    lenis.scrollTo(el ?? 0, { duration: 1.6, easing: t => 1 - Math.pow(1 - t, 4), ...opts });
  } else {
    (el || document.body).scrollIntoView({ behavior: 'smooth' });
  }
}

export function lockScroll(locked) {
  if (!lenis) return;
  if (locked) lenis.stop();
  else lenis.start();
}
