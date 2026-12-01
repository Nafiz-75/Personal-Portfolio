import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitText from '../../components/reactbits/SplitText';
import { PillLink } from '../../components/ui/Buttons';
import { works } from '../../data/content';
import { getLenis } from '../../lib/scroll';
import { cssVar, useTheme, useReducedMotion } from '../../lib/hooks';
import './works.css';

gsap.registerPlugin(ScrollTrigger);

const N = works.length;
const pad = n => String(n).padStart(2, '0');

function hasWebGL() {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

/** Static fallback (no WebGL / reduced motion): a snap-scrolling strip. */
function WorksFallback() {
  return (
    <div className="works-fallback container">
      <ul className="works-fallback__list">
        {works.map((w, i) => (
          <li key={w.id} className="works-fallback__item">
            <img src={w.imageSm} alt={`${w.title} — ${w.kicker}`} loading="lazy" width="800" height="500" />
            <div className="works-fallback__body">
              <span className="works__index">{pad(i + 1)}</span>
              <h3>{w.title}</h3>
              <p className="works__kicker">{w.kicker}</p>
              <p>{w.summary}</p>
              <div className="works__links">
                {w.links.map(l => (
                  <PillLink key={l.href} href={l.href} variant={l.label === 'Live' ? 'solid' : 'ghost'} magnetic={false}>
                    {l.label}
                  </PillLink>
                ))}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Works() {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const sceneRef = useRef(null);
  const stRef = useRef(null);
  const progressRef = useRef(null);
  const [active, setActive] = useState(0);
  const [hover, setHover] = useState(-1);
  const [gl] = useState(() => (typeof window === 'undefined' ? false : hasWebGL()));
  const theme = useTheme();
  const reduce = useReducedMotion();
  const enabled = gl && !reduce;

  /* lazy-boot the Three.js scene as the section approaches */
  useEffect(() => {
    if (!enabled) return undefined;
    let disposed = false;
    let io;
    const boot = async () => {
      const { default: WorksScene } = await import('../../three/WorksScene');
      if (disposed || !canvasRef.current) return;
      const mobile = window.matchMedia('(max-width: 767px)').matches;
      const scene = new WorksScene(canvasRef.current, works, { onActive: setActive, onHover: setHover, mobile });
      sceneRef.current = scene;
      scene.setTheme({ bg: cssVar('--gl-bg'), dust: cssVar('--gl-dust'), dark: document.documentElement.dataset.theme === 'dark' });
      if (stRef.current) scene.setProgress(stRef.current.progress * (N - 1));
      // only render while on screen
      io = new IntersectionObserver(([e]) => (e.isIntersecting ? scene.start() : scene.stop()), { rootMargin: '10%' });
      io.observe(stageRef.current);
    };
    const pre = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          pre.disconnect();
          boot();
        }
      },
      { rootMargin: '150% 0px' }
    );
    pre.observe(sectionRef.current);
    const onResize = () => sceneRef.current?.resize();
    window.addEventListener('resize', onResize);
    return () => {
      disposed = true;
      pre.disconnect();
      io?.disconnect();
      window.removeEventListener('resize', onResize);
      sceneRef.current?.dispose();
      sceneRef.current = null;
    };
  }, [enabled]);

  /* theme → scene colours */
  useEffect(() => {
    sceneRef.current?.setTheme({ bg: cssVar('--gl-bg'), dust: cssVar('--gl-dust'), dark: theme === 'dark' });
  }, [theme]);

  /* pin + scroll-to-progress */
  useLayoutEffect(() => {
    if (!enabled) return undefined;
    const ctx = gsap.context(() => {
      const st = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: () => `+=${(N - 1) * window.innerHeight * 0.75}`,
        pin: stageRef.current,
        pinSpacing: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        snap: {
          snapTo: 1 / (N - 1),
          duration: { min: 0.25, max: 0.7 },
          delay: 0.12,
          ease: 'power2.inOut'
        },
        onUpdate: self => {
          sceneRef.current?.setProgress(self.progress * (N - 1));
          if (progressRef.current) progressRef.current.style.transform = `scaleX(${self.progress.toFixed(4)})`;
        }
      });
      stRef.current = st;
      // header + rail entrance
      gsap.from('.works__head > *, .works__rail', {
        y: 40,
        autoAlpha: 0,
        duration: 1.1,
        ease: 'expo.out',
        stagger: 0.08,
        scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' }
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [enabled]);

  const goTo = i => {
    const st = stRef.current;
    const lenis = getLenis();
    if (!st) return;
    const y = st.start + (st.end - st.start) * (i / (N - 1));
    if (lenis) lenis.scrollTo(y, { duration: 1.2 });
    else window.scrollTo({ top: y, behavior: 'smooth' });
  };

  const onPointerMove = e => {
    const r = stageRef.current.getBoundingClientRect();
    sceneRef.current?.setPointer(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
  };
  const onClick = () => {
    if (hover < 0) return;
    if (hover === active) {
      const href = works[active].links[0]?.href;
      if (href) window.open(href, '_blank', 'noopener');
    } else goTo(hover);
  };

  const w = works[active];
  const cursorLabel = hover < 0 ? undefined : hover === active ? 'Open' : hover > active ? 'Next' : 'Prev';

  if (!enabled) {
    return (
      <section ref={sectionRef} className="works works--static" id="works-gallery" aria-labelledby="works-title">
        <div className="container works__head works__head--static">
          <span className="eyebrow">Independent projects</span>
          <h2 id="works-title" className="works__title display">
            Selected <span className="script">works</span>
          </h2>
        </div>
        <WorksFallback />
      </section>
    );
  }

  return (
    <section ref={sectionRef} className="works" id="works-gallery" aria-labelledby="works-title">
      <div ref={stageRef} className="works__stage">
        <div
          className="works__canvas-wrap"
          onPointerMove={onPointerMove}
          onPointerLeave={() => sceneRef.current?.clearPointer()}
          onClick={onClick}
          data-cursor={cursorLabel}
          style={{ cursor: hover >= 0 ? 'pointer' : undefined }}
          aria-hidden="true"
        >
          <canvas ref={canvasRef} className="works__canvas" />
        </div>

        <header className="works__head container">
          <div>
            <span className="eyebrow">Independent projects</span>
            <h2 id="works-title" className="works__title display">
              Selected <span className="script">works</span>
            </h2>
          </div>
          <p className="works__count" aria-hidden="true">
            <span className="works__count-now">{pad(active + 1)}</span>
            <span className="works__count-sep">/</span>
            <span>{pad(N)}</span>
          </p>
        </header>

        <nav className="works__rail" aria-label="Projects">
          <ol>
            {works.map((p, i) => (
              <li key={p.id}>
                <button type="button" className={i === active ? 'is-active' : ''} onClick={() => goTo(i)} aria-current={i === active}>
                  <span className="works__rail-num">{pad(i + 1)}</span>
                  <span className="works__rail-name">{p.title}</span>
                </button>
              </li>
            ))}
          </ol>
        </nav>

        <div className="works__info container" aria-live="polite">
          <div className="works__info-main">
            <p className="works__meta">
              <span className="works__index">{pad(active + 1)}</span>
              <span>{w.kicker}</span>
              {w.status && <span className="works__live">{w.status}</span>}
            </p>
            <SplitText
              key={w.id}
              text={w.title}
              tag="h3"
              className="works__name display"
              splitType="chars"
              effect="rise"
              mask
              delay={22}
              duration={0.8}
              trigger="load"
              textAlign="left"
            />
          </div>
          <div key={`${w.id}-d`} className="works__info-desc">
            <p>{w.summary}</p>
            <p className="works__point">{w.point}</p>
          </div>
          <div key={`${w.id}-l`} className="works__info-links">
            <ul className="works__tools">
              {w.tools.map(t => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <div className="works__links">
              {w.links.map((l, i) => (
                <PillLink key={l.href} href={l.href} variant={i === 0 ? 'solid' : 'ghost'}>
                  {l.label === 'Live' ? 'Visit live site' : l.label === 'Figma' ? 'View in Figma' : l.label}
                </PillLink>
              ))}
            </div>
          </div>
        </div>

        <div className="works__progress container" aria-hidden="true">
          <span className="works__progress-track">
            <span ref={progressRef} className="works__progress-fill" />
          </span>
          <span className="works__hint">Scroll to browse · click a screen</span>
        </div>
      </div>
    </section>
  );
}
