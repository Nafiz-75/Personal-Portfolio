import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { useFinePointer, useReducedMotion } from '../../lib/hooks';
import './ui.css';

/**
 * Two-part cursor: a precise dot plus a lagging ring that grows into a label
 * pill over anything with [data-cursor="Label"]. Uses gsap.quickTo so moves
 * never allocate tweens, and it pauses while the pointer is idle.
 */
export default function Cursor() {
  const fine = useFinePointer();
  const reduce = useReducedMotion();
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const labelRef = useRef(null);

  useEffect(() => {
    if (!fine || reduce) return undefined;
    const html = document.documentElement;
    html.classList.add('has-cursor');
    const dot = dotRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;

    const dx = gsap.quickTo(dot, 'x', { duration: 0.08, ease: 'power3' });
    const dy = gsap.quickTo(dot, 'y', { duration: 0.08, ease: 'power3' });
    const rx = gsap.quickTo(ring, 'x', { duration: 0.45, ease: 'power3' });
    const ry = gsap.quickTo(ring, 'y', { duration: 0.45, ease: 'power3' });
    let current = null;
    let shown = false;

    const setState = target => {
      const text = target?.getAttribute('data-cursor') || '';
      const interactive = !!target;
      if (current === target) return;
      current = target;
      label.textContent = text;
      ring.dataset.state = text ? 'label' : interactive ? 'hover' : 'idle';
      dot.dataset.state = text ? 'hidden' : 'idle';
    };

    const onMove = e => {
      if (!shown) {
        shown = true;
        gsap.set([dot, ring], { x: e.clientX, y: e.clientY });
        gsap.to([dot, ring], { autoAlpha: 1, duration: 0.3 });
      }
      dx(e.clientX);
      dy(e.clientY);
      rx(e.clientX);
      ry(e.clientY);
      const t = e.target.closest?.('[data-cursor], a, button, [role="button"], input, label');
      setState(t);
    };
    const onLeave = () => {
      shown = false;
      gsap.to([dot, ring], { autoAlpha: 0, duration: 0.25 });
    };
    const onDown = () => gsap.to(ring, { scale: 0.82, duration: 0.18, ease: 'power2.out' });
    const onUp = () => gsap.to(ring, { scale: 1, duration: 0.5, ease: 'elastic.out(1, 0.4)' });

    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    return () => {
      html.classList.remove('has-cursor');
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
    };
  }, [fine, reduce]);

  if (!fine || reduce) return null;
  return (
    <>
      <div ref={ringRef} className="cursor-ring" data-state="idle" aria-hidden="true">
        <span ref={labelRef} className="cursor-ring__label" />
      </div>
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
    </>
  );
}
