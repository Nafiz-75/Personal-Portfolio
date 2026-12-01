import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitText from '../../components/reactbits/SplitText';
import BlurText from '../../components/reactbits/BlurText';
import DecryptedText from '../../components/reactbits/DecryptedText';
import Magnet from '../../components/reactbits/Magnet';
import { ArrowCircle } from '../../components/ui/Buttons';
import { ArrowDown } from '../../components/ui/Icons';
import { Sky, Plane, Building, Sash, Sparkle } from './HeroArt';
import { scrollToTarget } from '../../lib/scroll';
import { useIsDesktop, useReducedMotion } from '../../lib/hooks';
import { profile } from '../../data/content';
import './hero.css';

gsap.registerPlugin(ScrollTrigger);

/**
 * Hero — a coded rebuild of the reference composition.
 * Desktop positions are authored on the reference's 1672×941 grid using the
 * --u unit (1u = 1 reference pixel at the current viewport width), so the
 * layout scales 1:1 with the reference. Smaller screens re-flow the same
 * layers into a stacked composition.
 */
export default function Hero({ play }) {
  const root = useRef(null);
  const [stage, setStage] = useState(0);
  const desktop = useIsDesktop();
  const reduce = useReducedMotion();

  /* Hide everything that will be choreographed before first paint. */
  useLayoutEffect(() => {
    if (reduce) {
      setStage(9);
      return undefined;
    }
    const ctx = gsap.context(() => {
      gsap.set('[data-intro]', { autoAlpha: 0 });
      gsap.set('.hero__arch', { clipPath: 'inset(100% 0% 0% 0%)' });
      gsap.set('.hero__ring circle', { strokeDashoffset: 3200 });
      gsap.set('.hero__purpose', { clipPath: 'inset(-20% 100% -20% 0%)' });
      gsap.set('.plane__trail', { clipPath: 'inset(0% 100% 0% 0%)' });
      gsap.set('.plane__move', { x: -250, y: 58 });
    }, root);
    return () => ctx.revert();
  }, [reduce]);

  /* Opening choreography — starts when the preloader hands over. */
  useEffect(() => {
    if (!play || reduce) return undefined;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
      tl.to('.hero__arch', { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.6, ease: 'expo.inOut' }, 0)
        .fromTo('.hero__arch .sky', { scale: 1.25 }, { scale: 1, duration: 2.2, ease: 'expo.out' }, 0.2)
        .to('.hero__ring circle', { strokeDashoffset: 0, duration: 2.6, ease: 'power2.inOut' }, 0.1)
        .to('.hero__ghost', { autoAlpha: 1, duration: 1.2 }, 0.6)
        .call(() => setStage(1), null, 0.25)
        .call(() => setStage(2), null, 0.5)
        .call(() => setStage(3), null, 0.72)
        .fromTo(
          '.hero__person',
          { autoAlpha: 0, y: 140, filter: 'blur(14px)' },
          { autoAlpha: 1, y: 0, filter: 'blur(0px)', duration: 1.8, clearProps: 'filter' },
          0.45
        )
        .fromTo('.hero__sash', { autoAlpha: 0, xPercent: 30, yPercent: 60 }, { autoAlpha: 1, xPercent: 0, yPercent: 0, duration: 1.6 }, 0.85)
        .fromTo('.hero__building', { autoAlpha: 0, y: 50 }, { autoAlpha: 1, y: 0, duration: 1.8 }, 0.9)
        .to('.hero__purpose', { autoAlpha: 1, clipPath: 'inset(-20% -5% -20% 0%)', duration: 1.5, ease: 'power2.inOut' }, 1.45)
        .fromTo('.hero__sparkle', { autoAlpha: 0, scale: 0, rotate: -90 }, { autoAlpha: 1, scale: 1, rotate: 0, duration: 1.2, ease: 'back.out(2)' }, 1.2)
        .to('.hero__plane', { autoAlpha: 1, duration: 0.3 }, 1.0)
        .to('.plane__move', { x: 0, y: 0, duration: 2.6, ease: 'power2.out' }, 1.0)
        .to('.plane__trail', { clipPath: 'inset(0% 0% 0% 0%)', duration: 2.6, ease: 'power2.out' }, 1.0)
        .call(() => setStage(4), null, 1.5)
        .fromTo(
          '.hero [data-intro="rise"]',
          { autoAlpha: 0, y: 40 },
          { autoAlpha: 1, y: 0, duration: 1.2, stagger: 0.08 },
          1.6
        )
        .fromTo('.hero__scroll-line', { scaleY: 0 }, { scaleY: 1, duration: 1, ease: 'power2.inOut' }, 2.0);
    }, root);
    return () => ctx.revert();
  }, [play, reduce]);

  /* Scroll-out parallax: layers separate in depth as the hero leaves. */
  useEffect(() => {
    if (reduce) return undefined;
    const ctx = gsap.context(() => {
      const st = { trigger: root.current, start: 'top top', end: 'bottom top', scrub: 0.6 };
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px) and (min-aspect-ratio: 5/4)', () => {
        gsap.to('.hero__tomorrow-inner', { xPercent: -14, ease: 'none', scrollTrigger: st });
        gsap.to('.hero__person-wrap', { yPercent: 10, scale: 0.96, ease: 'none', scrollTrigger: st });
        gsap.to('.hero__arch-wrap', { yPercent: 18, ease: 'none', scrollTrigger: st });
        gsap.to('.hero__building-wrap', { yPercent: 12, ease: 'none', scrollTrigger: st });
        gsap.to('.hero__copy-wrap', { yPercent: -30, autoAlpha: 0, ease: 'none', scrollTrigger: { ...st, end: '70% top' } });
      });
      mm.add('(max-width: 1023px), (max-aspect-ratio: 5/4)', () => {
        gsap.to('.hero__art-wrap', { yPercent: 8, ease: 'none', scrollTrigger: st });
      });
    }, root);
    return () => ctx.revert();
  }, [reduce]);

  /* Pointer parallax via CSS custom properties (independent of GSAP transforms). */
  useEffect(() => {
    if (!desktop || reduce) return undefined;
    const el = root.current;
    const state = { x: 0, y: 0 };
    const setX = gsap.quickTo(state, 'x', { duration: 1.2, ease: 'power3', onUpdate: () => el.style.setProperty('--mx', state.x.toFixed(4)) });
    const setY = gsap.quickTo(state, 'y', { duration: 1.2, ease: 'power3', onUpdate: () => el.style.setProperty('--my', state.y.toFixed(4)) });
    const onMove = e => {
      setX(e.clientX / window.innerWidth - 0.5);
      setY(e.clientY / window.innerHeight - 0.5);
    };
    el.addEventListener('pointermove', onMove, { passive: true });
    return () => el.removeEventListener('pointermove', onMove);
  }, [desktop, reduce]);

  return (
    <section ref={root} className="hero" id="top" aria-label="Introduction">
      <div className="hero__paper" aria-hidden="true" />

      {/* -------- background art -------- */}
      <svg className="hero__ring" viewBox="0 0 1000 1000" aria-hidden="true">
        <circle cx="500" cy="500" r="499" strokeDasharray="3200" />
      </svg>
      <span className="hero__sparkle-wrap" aria-hidden="true">
        <Sparkle className="hero__sparkle" />
      </span>

      <div className="hero__arch-wrap hero__art-wrap" aria-hidden="true">
        <div className="hero__arch">
          <Sky />
        </div>
        <div className="hero__ghost" data-intro />
      </div>
      <div className="hero__plane" data-intro aria-hidden="true">
        <Plane />
      </div>
      <div className="hero__building-wrap hero__art-wrap" aria-hidden="true">
        <div className="hero__building" data-intro>
          <Building />
        </div>
      </div>

      {/* -------- copy -------- */}
      <div className="hero__eyebrow" aria-hidden={stage < 1}>
        <DecryptedText text="UI/UX DESIGNER" play={stage >= 1} speed={34} className="hero__eyebrow-text" />
        <span className="hero__eyebrow-line" data-intro="rise" />
      </div>

      <h1 className="hero__title">
        <span className="hero__designing">
          {stage >= 1 ? <BlurText as="span" text="Designing" animateBy="letters" delay={45} duration={1} play /> : <span className="hero__ghost-text">Designing</span>}
        </span>
        <span className="hero__better">
          {stage >= 2 ? (
            <SplitText text="Better" tag="span" splitType="chars" delay={55} duration={1.1} trigger="load" textAlign="left" mask effect="rise" />
          ) : (
            <span className="hero__ghost-text">Better</span>
          )}
        </span>
        <span className="hero__tomorrow">
          <span className="hero__tomorrow-inner">
            {stage >= 3 ? (
              <SplitText text="Tomorrow" tag="span" splitType="chars" delay={60} duration={1.3} trigger="load" textAlign="left" effect="flip" />
            ) : (
              <span className="hero__ghost-text">Tomorrow</span>
            )}
          </span>
        </span>
        <span className="hero__purpose script">With Purpose.</span>
      </h1>

      <div className="hero__person-wrap hero__art-wrap" aria-hidden="true">
        <img
          className="hero__person"
          src={import.meta.env.BASE_URL + 'images/portrait.webp'}
          srcSet={`${import.meta.env.BASE_URL}images/portrait-sm.webp 431w, ${import.meta.env.BASE_URL}images/portrait.webp 862w`}
          sizes="(min-width: 1024px) 52vw, 92vw"
          width="862"
          height="1024"
          alt=""
          fetchPriority="high"
          decoding="async"
          data-intro
        />
        <div className="hero__sash" data-intro>
          <Sash />
        </div>
      </div>

      <div className="hero__copy-wrap">
        <p className="hero__intro">
          {stage >= 4 ? <BlurText as="span" text={profile.intro} delay={28} duration={0.9} play /> : <span className="hero__ghost-text">{profile.intro}</span>}
        </p>

        <a
          href="#professional"
          className="hero__featured"
          data-intro="rise"
          data-cursor="View"
          onClick={e => {
            e.preventDefault();
            scrollToTarget('#professional');
          }}
        >
          <img src={import.meta.env.BASE_URL + 'images/obaknil-thumb.webp'} alt="Obaknil booking app banner — beach at sunset" width="480" height="273" loading="eager" />
          <span className="hero__featured-text">
            <span className="hero__featured-label">Featured Project</span>
            <span className="hero__featured-name">ObakNil</span>
          </span>
          <ArrowCircle variant="solid" size={44} />
        </a>
      </div>

      <div className="hero__explore" data-intro="rise">
        <Magnet padding={60} magnetStrength={4} maxOffset={12}>
          <a
            href="#works"
            className="hero__explore-link"
            onClick={e => {
              e.preventDefault();
              scrollToTarget('#works');
            }}
          >
            <span className="hero__explore-text">
              Explore
              <br />
              My Work
            </span>
            <span className="hero__explore-rule" aria-hidden="true">
              <i />
              <i />
            </span>
            <ArrowCircle variant="outline" size={42} />
          </a>
        </Magnet>
      </div>

      <button
        type="button"
        className="hero__scroll"
        data-intro="rise"
        onClick={() => scrollToTarget('#marquee')}
        aria-label="Scroll down to continue"
      >
        <span className="hero__mouse">
          <ArrowDown width={16} height={16} />
        </span>
        <span>Scroll Down</span>
        <span className="hero__scroll-line" aria-hidden="true" />
      </button>

      <div className="hero__tags" data-intro="rise">
        <span className="hero__tags-rule" aria-hidden="true" />
        <span>UI/UX</span>
        <span className="hero__dot" aria-hidden="true" />
        <span>Product Design</span>
        <span className="hero__dot" aria-hidden="true" />
        <span>Digital Experiences</span>
      </div>
    </section>
  );
}
