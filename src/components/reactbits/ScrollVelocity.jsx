import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { onScrollVelocity } from '../../lib/scroll';
import './ScrollVelocity.css';

/**
 * React Bits <ScrollVelocity/> — infinite marquee rows whose speed and
 * direction respond to scroll velocity. Ported from motion/react to the
 * shared Lenis velocity + GSAP ticker (no extra animation runtime).
 */
function VelocityRow({ children, baseVelocity = 60, numCopies = 6, className = '', skewOnScroll = true }) {
  const trackRef = useRef(null);
  const firstRef = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    const first = firstRef.current;
    if (!track || !first) return undefined;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let x = 0;
    let dir = 1;
    let vel = 0;
    let smooth = 0;
    let width = first.offsetWidth;
    let visible = true;

    const ro = new ResizeObserver(() => {
      width = first.offsetWidth;
    });
    ro.observe(first);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
    });
    io.observe(track);
    const off = onScrollVelocity(v => {
      vel = v;
    });

    const tick = (_, delta) => {
      if (!visible || !width) return;
      smooth += (vel - smooth) * 0.08;
      vel *= 0.9;
      const factor = smooth * 0.08;
      if (factor < -0.02) dir = -1;
      else if (factor > 0.02) dir = 1;
      const speed = reduce ? 0 : baseVelocity * dir * (1 + Math.abs(factor));
      x -= (speed * delta) / 1000;
      x = gsap.utils.wrap(-width, 0, x);
      const skew = skewOnScroll && !reduce ? gsap.utils.clamp(-8, 8, -smooth * 0.35) : 0;
      track.style.transform = `translate3d(${x}px,0,0) skewX(${skew}deg)`;
    };
    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      ro.disconnect();
      io.disconnect();
      off();
    };
  }, [baseVelocity, skewOnScroll]);

  return (
    <div className={`scroll-velocity__row ${className}`}>
      <div ref={trackRef} className="scroll-velocity__track">
        {Array.from({ length: numCopies }, (_, i) => (
          <span key={i} ref={i === 0 ? firstRef : null} className="scroll-velocity__item" aria-hidden={i > 0}>
            {children}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function ScrollVelocity({ texts = [], velocity = 60, className = '', rowClassName = '', ...rest }) {
  return (
    <div className={`scroll-velocity ${className}`}>
      {texts.map((t, i) => (
        <VelocityRow key={i} baseVelocity={i % 2 ? -velocity : velocity} className={rowClassName} {...rest}>
          {t}
        </VelocityRow>
      ))}
    </div>
  );
}
