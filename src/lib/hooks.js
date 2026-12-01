import { useCallback, useEffect, useState, useSyncExternalStore } from 'react';

/* ---------------- media queries ---------------- */
export function useMedia(query, fallback = false) {
  const subscribe = useCallback(
    cb => {
      const mql = window.matchMedia(query);
      mql.addEventListener('change', cb);
      return () => mql.removeEventListener('change', cb);
    },
    [query]
  );
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => fallback
  );
}

export const useIsDesktop = () => useMedia('(min-width: 1024px) and (min-aspect-ratio: 5/4)');
export const useFinePointer = () => useMedia('(hover: hover) and (pointer: fine)');
export const useReducedMotion = () => useMedia('(prefers-reduced-motion: reduce)');

/* ---------------- theme ---------------- */
const themeListeners = new Set();
const readTheme = () => document.documentElement.dataset.theme || 'light';

function applyTheme(next) {
  document.documentElement.dataset.theme = next;
  try {
    localStorage.setItem('ni-theme', next);
  } catch {
    /* private mode */
  }
  const meta = document.querySelectorAll('meta[name="theme-color"]');
  meta.forEach(m => m.setAttribute('content', next === 'dark' ? '#090E16' : '#F2EDE6'));
  themeListeners.forEach(fn => fn());
}

/**
 * Toggles the theme with a circular reveal that grows out of the button the
 * user pressed (View Transitions API), falling back to a plain cross-fade.
 */
export function toggleTheme(origin) {
  const next = readTheme() === 'dark' ? 'light' : 'dark';
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!document.startViewTransition || reduce) {
    applyTheme(next);
    return;
  }
  const rect = origin?.getBoundingClientRect?.();
  const x = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
  const y = rect ? rect.top + rect.height / 2 : 0;
  const r = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
  const vt = document.startViewTransition(() => applyTheme(next));
  vt.ready.then(() => {
    document.documentElement.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
      { duration: 900, easing: 'cubic-bezier(0.65, 0, 0.35, 1)', pseudoElement: '::view-transition-new(root)' }
    );
  });
}

export function useTheme() {
  return useSyncExternalStore(
    cb => {
      themeListeners.add(cb);
      return () => themeListeners.delete(cb);
    },
    readTheme,
    () => 'light'
  );
}

/* ---------------- misc ---------------- */
export function useInView(ref, { rootMargin = '200px', once = true } = {}) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) io.disconnect();
        } else if (!once) setInView(false);
      },
      { rootMargin }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, rootMargin, once]);
  return inView;
}

/** Resolve a CSS custom property to its current computed value. */
export const cssVar = (name, el = document.documentElement) =>
  getComputedStyle(el).getPropertyValue(name).trim();
