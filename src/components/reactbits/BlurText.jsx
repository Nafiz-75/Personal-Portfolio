import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * React Bits <BlurText/> — words (or letters) arrive from a soft blur with a
 * small vertical drift. GSAP port of the motion/react original; can play on
 * view (default) or be driven by the parent via `play`.
 */
export default function BlurText({
  text = '',
  as: Tag = 'p',
  animateBy = 'words',
  direction = 'top',
  delay = 80,
  duration = 0.9,
  play,
  className = '',
  onAnimationComplete
}) {
  const ref = useRef(null);
  const parts = animateBy === 'words' ? text.split(' ') : text.split('');

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const pieces = el.querySelectorAll('.blur-text__p');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set(pieces, { opacity: 1 });
      return undefined;
    }
    const y = direction === 'top' ? -24 : 24;
    gsap.set(pieces, { opacity: 0, filter: 'blur(12px)', y });
    const tl = gsap.timeline({ paused: true, onComplete: onAnimationComplete });
    tl.to(pieces, {
      opacity: 1,
      filter: 'blur(0px)',
      y: 0,
      duration,
      ease: 'power3.out',
      stagger: delay / 1000,
      clearProps: 'filter,transform'
    });
    let st;
    if (play === undefined) {
      st = ScrollTrigger.create({ trigger: el, start: 'top 88%', once: true, onEnter: () => tl.play() });
    } else if (play) tl.play();
    return () => {
      st?.kill();
      tl.kill();
    };
  }, [text, animateBy, direction, delay, duration, play, onAnimationComplete]);

  return (
    <Tag ref={ref} className={`blur-text ${className}`} aria-label={text}>
      {parts.map((p, i) => (
        <span key={i} aria-hidden="true" className="blur-text__p" style={{ display: 'inline-block', willChange: 'filter, transform, opacity' }}>
          {p}
          {animateBy === 'words' && i < parts.length - 1 ? ' ' : ''}
        </span>
      ))}
    </Tag>
  );
}
