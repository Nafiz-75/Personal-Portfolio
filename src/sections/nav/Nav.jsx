import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Logo from '../../components/ui/Logo';
import { Home, Sun, Moon, ArrowUpRight } from '../../components/ui/Icons';
import { nav, profile } from '../../data/content';
import { scrollToTarget, lockScroll, getLenis } from '../../lib/scroll';
import { toggleTheme, useTheme, useIsDesktop } from '../../lib/hooks';
import './nav.css';

gsap.registerPlugin(ScrollTrigger);

function ThemeButton({ className = '' }) {
  const theme = useTheme();
  return (
    <button
      type="button"
      className={`theme-btn ${className}`}
      onClick={e => toggleTheme(e.currentTarget)}
      aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
      data-cursor={theme === 'dark' ? 'Light' : 'Dark'}
    >
      <span className="theme-btn__icons" data-theme-icon={theme}>
        <Sun className="theme-btn__sun" />
        <Moon className="theme-btn__moon" />
      </span>
    </button>
  );
}

/* ------------------------------------------------------------------
   Desktop: the vertical capsule from the reference, kept on screen for
   the whole journey. A navy "gooey" indicator stretches between items.
------------------------------------------------------------------- */
function PillNav({ active, progressRef, show }) {
  const pillRef = useRef(null);
  const indRef = useRef(null);
  const itemsRef = useRef([]);

  useLayoutEffect(() => {
    const ind = indRef.current;
    const pill = pillRef.current;
    if (!ind || !pill) return;
    const idx = nav.findIndex(n => n.id === active);
    const home = active === 'top' || idx < 0;
    const target = home ? pill.querySelector('.pill-nav__home') : itemsRef.current[idx];
    if (!target) return;
    const pr = pill.getBoundingClientRect();
    const tr = target.getBoundingClientRect();
    const to = {
      x: tr.left - pr.left,
      y: tr.top - pr.top,
      width: tr.width,
      height: tr.height,
      borderRadius: tr.height / 2
    };
    const from = gsap.getProperty(ind, 'y');
    const dist = Math.abs(to.y - from);
    gsap
      .timeline({ overwrite: true })
      .to(ind, { scaleX: dist > 4 ? 0.7 : 1, duration: 0.22, ease: 'power2.in' }, 0)
      .to(ind, { ...to, duration: 0.7, ease: 'expo.out' }, 0.05)
      .to(ind, { scaleX: 1, duration: 0.6, ease: 'elastic.out(1, 0.45)' }, 0.3);
  }, [active]);

  useEffect(() => {
    const onResize = () => {
      // re-snap indicator on resize
      const ind = indRef.current;
      const pill = pillRef.current;
      const idx = nav.findIndex(n => n.id === active);
      const target = idx < 0 ? pill?.querySelector('.pill-nav__home') : itemsRef.current[idx];
      if (!ind || !pill || !target) return;
      const pr = pill.getBoundingClientRect();
      const tr = target.getBoundingClientRect();
      gsap.set(ind, { x: tr.left - pr.left, y: tr.top - pr.top, width: tr.width, height: tr.height, borderRadius: tr.height / 2 });
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [active]);

  return (
    <nav ref={pillRef} className={`pill-nav ${show ? 'is-shown' : ''}`} aria-label="Primary">
      <span ref={indRef} className="pill-nav__indicator" aria-hidden="true" />
      <a
        href="#top"
        className={`pill-nav__home ${active === 'top' ? 'is-active' : ''}`}
        aria-label="Home"
        aria-current={active === 'top' ? 'true' : undefined}
        onClick={e => {
          e.preventDefault();
          scrollToTarget(0);
        }}
      >
        <Home />
      </a>
      <ul className="pill-nav__list">
        {nav.map((item, i) => (
          <li key={item.id}>
            <a
              ref={el => (itemsRef.current[i] = el)}
              href={`#${item.id}`}
              className={`pill-nav__link ${active === item.id ? 'is-active' : ''}`}
              aria-current={active === item.id ? 'true' : undefined}
              onClick={e => {
                e.preventDefault();
                scrollToTarget(`#${item.id}`);
              }}
            >
              <span className="pill-nav__label" data-text={item.label}>
                <span>{item.label}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
      <span className="pill-nav__progress" aria-hidden="true">
        <span ref={progressRef} className="pill-nav__progress-fill" />
      </span>
      <ThemeButton className="pill-nav__theme" />
    </nav>
  );
}

/* ------------------------------------------------------------------
   Mobile/tablet: compact bar + staggered full-screen menu (layered
   colour sweeps, numbered links) in the spirit of React Bits
   StaggeredMenu, rebuilt to share the site's tokens.
------------------------------------------------------------------- */
function MobileMenu({ open, onClose, active }) {
  const rootRef = useRef(null);
  const tlRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set('.m-menu__layer, .m-menu__panel', { xPercent: 101 });
      gsap.set('.m-menu__link-inner', { yPercent: 120, rotate: 6 });
      gsap.set('.m-menu__foot > *', { autoAlpha: 0, y: 20 });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    tlRef.current?.kill();
    const q = gsap.utils.selector(root);
    if (open) {
      root.style.visibility = 'visible';
      tlRef.current = gsap
        .timeline()
        .to(q('.m-menu__layer'), { xPercent: 0, duration: 0.55, ease: 'power4.out', stagger: 0.08 })
        .to(q('.m-menu__panel'), { xPercent: 0, duration: 0.7, ease: 'power4.out' }, 0.16)
        .to(q('.m-menu__link-inner'), { yPercent: 0, rotate: 0, duration: 0.9, ease: 'expo.out', stagger: 0.07 }, 0.35)
        .to(q('.m-menu__foot > *'), { autoAlpha: 1, y: 0, duration: 0.6, ease: 'power3.out', stagger: 0.06 }, 0.6);
    } else {
      tlRef.current = gsap
        .timeline({ onComplete: () => (root.style.visibility = 'hidden') })
        .to(q('.m-menu__link-inner'), { yPercent: 120, duration: 0.3, ease: 'power2.in', stagger: 0.02 }, 0)
        .to(q('.m-menu__foot > *'), { autoAlpha: 0, duration: 0.2 }, 0)
        .to(q('.m-menu__panel, .m-menu__layer'), { xPercent: 101, duration: 0.45, ease: 'power3.in', stagger: -0.05 }, 0.12);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = e => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <div ref={rootRef} className="m-menu" id="mobile-menu" aria-hidden={!open} style={{ visibility: 'hidden' }}>
      <span className="m-menu__layer m-menu__layer--a" />
      <span className="m-menu__layer m-menu__layer--b" />
      <div className="m-menu__panel" role="dialog" aria-modal="true" aria-label="Site menu">
        <ul className="m-menu__list">
          {[{ id: 'top', label: 'Home' }, ...nav].map((item, i) => (
            <li key={item.id} className="m-menu__item">
              <a
                href={`#${item.id}`}
                className={`m-menu__link ${active === item.id ? 'is-active' : ''}`}
                tabIndex={open ? 0 : -1}
                onClick={e => {
                  e.preventDefault();
                  onClose();
                  setTimeout(() => scrollToTarget(item.id === 'top' ? 0 : `#${item.id}`), 380);
                }}
              >
                <span className="m-menu__link-inner">
                  <span className="m-menu__num">0{i + 1}</span>
                  {item.label}
                </span>
              </a>
            </li>
          ))}
        </ul>
        <div className="m-menu__foot">
          <a href={`mailto:${profile.email}`} tabIndex={open ? 0 : -1}>
            {profile.email}
          </a>
          <div className="m-menu__socials">
            <a href={profile.behance} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1}>
              Behance <ArrowUpRight width={14} height={14} />
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1}>
              GitHub <ArrowUpRight width={14} height={14} />
            </a>
            <a href={profile.resume} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1}>
              Résumé <ArrowUpRight width={14} height={14} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Nav({ show }) {
  const desktop = useIsDesktop();
  const [active, setActive] = useState('top');
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const progressRef = useRef(null);

  /* active-section tracking + progress + hide-on-scroll for the logo bar */
  useEffect(() => {
    let triggers = [];
    const build = () => {
      triggers.forEach(tr => tr.kill());
      triggers = ['top', ...nav.map(n => n.id)]
        .filter(id => document.getElementById(id))
        .map(id =>
          ScrollTrigger.create({
            trigger: `#${id}`,
            start: 'top 55%',
            end: 'bottom 55%',
            onToggle: self => self.isActive && setActive(id)
          })
        );
      ScrollTrigger.refresh();
    };
    const prog = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: self => {
        if (progressRef.current) progressRef.current.style.transform = `scaleY(${self.progress.toFixed(4)})`;
        setHidden(self.scroll() > window.innerHeight * 0.6 && self.direction === 1);
        setScrolled(self.scroll() > window.innerHeight * 0.7);
      }
    });
    if (window.__sectionsReady) build();
    window.addEventListener('sections-ready', build);
    return () => {
      window.removeEventListener('sections-ready', build);
      triggers.forEach(tr => tr.kill());
      prog.kill();
    };
  }, []);

  const close = useCallback(() => setOpen(false), []);
  useEffect(() => {
    lockScroll(open);
    document.documentElement.classList.toggle('menu-open', open);
  }, [open]);
  useEffect(() => {
    if (desktop && open) setOpen(false);
  }, [desktop, open]);

  return (
    <>
      <a className="skip-link" href="#main" onClick={() => getLenis()?.scrollTo('#main')}>
        Skip to content
      </a>
      <header className={`site-header ${hidden && !open ? 'is-hidden' : ''} ${show ? 'is-shown' : ''} ${scrolled ? 'is-scrolled' : ''}`}>
        <Logo className="site-header__logo" />
        {!desktop && (
          <div className="site-header__actions">
            <ThemeButton />
            <button
              type="button"
              className={`menu-btn ${open ? 'is-open' : ''}`}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen(o => !o)}
            >
              <span className="menu-btn__text">
                <span>Menu</span>
                <span>Close</span>
              </span>
              <span className="menu-btn__icon" aria-hidden="true">
                <i />
                <i />
              </span>
            </button>
          </div>
        )}
      </header>
      {desktop ? <PillNav active={active} progressRef={progressRef} show={show} /> : <MobileMenu open={open} onClose={close} active={active} />}
    </>
  );
}
