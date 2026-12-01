import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { animate, utils } from 'animejs';
import SplitText from '../../components/reactbits/SplitText';
import { LogoMark } from '../../components/ui/Logo';
import { lockScroll } from '../../lib/scroll';
import './preloader.css';

const WORDS = ['Research', 'Strategy', 'Interface', 'Prototype', 'Purpose'];

/** Waits for fonts + the hero portrait so the reveal never shows a half-painted hero. */
function loadCriticalAssets() {
  const fonts = document.fonts?.ready ?? Promise.resolve();
  const img = new Promise(res => {
    const i = new Image();
    i.onload = i.onerror = () => (i.decode ? i.decode().catch(() => {}).then(res) : res());
    i.src = import.meta.env.BASE_URL + 'images/portrait.webp';
  });
  return Promise.all([fonts, img]);
}

/**
 * Opening sequence:
 *  1. Monogram ribbons draw in, counter ticks with real asset loading (Anime.js).
 *  2. Craft words flip through with React Bits SplitText.
 *  3. Two colour curtains lift with a curved edge, handing over to the hero.
 */
export default function Preloader({ onDone }) {
  const root = useRef(null);
  const counterRef = useRef(null);
  const [word, setWord] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const doneRef = useRef(onDone);
  doneRef.current = onDone;

  useLayoutEffect(() => {
    document.body.classList.add('is-loading');
    lockScroll(true);
    window.scrollTo(0, 0);
  }, []);

  /* counter driven by Anime.js; slows near 100 until assets are in */
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const state = { v: 0 };
    let assetsReady = false;
    const minTime = reduce ? 200 : 2300;
    const started = performance.now();
    loadCriticalAssets().then(() => {
      assetsReady = true;
    });
    const el = counterRef.current;
    const anim = animate(state, {
      v: 86,
      duration: minTime,
      ease: 'inOutQuart',
      onUpdate: () => {
        el.textContent = utils.padStart(String(Math.round(state.v)), 3, '0');
      }
    });
    let raf;
    const finish = () => {
      if (!assetsReady || performance.now() - started < minTime) {
        raf = requestAnimationFrame(finish);
        return;
      }
      animate(state, {
        v: 100,
        duration: 520,
        ease: 'outExpo',
        onUpdate: () => {
          el.textContent = utils.padStart(String(Math.round(state.v)), 3, '0');
        },
        onComplete: () => setLoaded(true)
      });
    };
    raf = requestAnimationFrame(finish);
    return () => {
      anim.pause();
      cancelAnimationFrame(raf);
    };
  }, []);

  /* word cycle */
  useEffect(() => {
    if (loaded) return undefined;
    const id = setInterval(() => setWord(w => Math.min(w + 1, WORDS.length - 1)), 520);
    return () => clearInterval(id);
  }, [loaded]);

  /* intro of the static parts */
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.preloader__mark path', {
        scale: 0,
        transformOrigin: '50% 50%',
        rotate: -30,
        duration: 1.1,
        ease: 'expo.out',
        stagger: 0.12
      });
      gsap.from('.preloader__meta > *', { y: 20, autoAlpha: 0, duration: 0.9, ease: 'power3.out', stagger: 0.08, delay: 0.2 });
      gsap.fromTo('.preloader__bar-fill', { scaleX: 0 }, { scaleX: 0.86, duration: 2.3, ease: 'power4.inOut' });
    }, root);
    return () => ctx.revert();
  }, []);

  /* exit */
  useEffect(() => {
    if (!loaded) return undefined;
    setWord(WORDS.length - 1);
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          document.body.classList.remove('is-loading');
          lockScroll(false);
          root.current.style.display = 'none';
        }
      });
      tl.to('.preloader__bar-fill', { scaleX: 1, duration: 0.35, ease: 'power2.out' })
        .to('.preloader__stage', { yPercent: -40, autoAlpha: 0, duration: 0.8, ease: 'power3.in' }, 0.25)
        .to('.preloader__meta > *', { y: -20, autoAlpha: 0, duration: 0.5, stagger: 0.04, ease: 'power2.in' }, 0.2)
        .to('.preloader__curtain--front', { yPercent: -100, duration: 1.15, ease: 'expo.inOut' }, 0.75)
        .to('.preloader__curtain--front', { '--curve': '0%', duration: 1.15, ease: 'power2.inOut' }, 0.75)
        .to('.preloader__curtain--back', { yPercent: -100, duration: 1.15, ease: 'expo.inOut' }, 0.92)
        .to('.preloader__curtain--back', { '--curve': '0%', duration: 1.15, ease: 'power2.inOut' }, 0.92)
        .call(() => doneRef.current?.(), null, 1.2);
    }, root);
    return () => ctx.revert();
  }, [loaded]);

  return (
    <div ref={root} className="preloader" role="status" aria-live="polite" aria-label="Loading portfolio">
      <div className="preloader__curtain preloader__curtain--back" />
      <div className="preloader__curtain preloader__curtain--front">
        <div className="preloader__stage">
          <LogoMark className="preloader__mark" />
          <div className="preloader__word" aria-hidden="true">
            <SplitText
              key={WORDS[word]}
              text={WORDS[word]}
              tag="span"
              splitType="chars"
              effect="flip"
              delay={28}
              duration={0.7}
              trigger="load"
              textAlign="center"
            />
          </div>
        </div>

        <div className="preloader__meta">
          <span className="preloader__name">Nafiz Imtiaz</span>
          <span className="preloader__role">UI/UX Designer — Portfolio ©2026</span>
        </div>

        <div className="preloader__count">
          <span ref={counterRef}>000</span>
          <sup>%</sup>
        </div>
        <div className="preloader__bar">
          <span className="preloader__bar-fill" />
        </div>
      </div>
    </div>
  );
}
