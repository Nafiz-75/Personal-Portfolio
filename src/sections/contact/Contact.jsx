import { useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitText from '../../components/reactbits/SplitText';
import TextPressure from '../../components/reactbits/TextPressure';
import Magnet from '../../components/reactbits/Magnet';
import { ArrowCircle } from '../../components/ui/Buttons';
import { Behance, Github, Copy, Check, Download, ArrowUpRight } from '../../components/ui/Icons';
import { LogoMark } from '../../components/ui/Logo';
import { profile } from '../../data/content';
import { scrollToTarget } from '../../lib/scroll';
import { useFinePointer, useTheme } from '../../lib/hooks';
import './contact.css';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const root = useRef(null);
  const [copied, setCopied] = useState(false);
  const fine = useFinePointer();
  const theme = useTheme();

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // panel rises over the previous section with softening corners
      gsap.fromTo(
        '.contact__panel',
        { borderTopLeftRadius: '48vw 10vw', borderTopRightRadius: '48vw 10vw', yPercent: 6 },
        {
          borderTopLeftRadius: '40px 40px',
          borderTopRightRadius: '40px 40px',
          yPercent: 0,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'top 30%', scrub: true }
        }
      );
      gsap.from('.contact__mail, .contact__row > *', {
        y: 40,
        autoAlpha: 0,
        stagger: 0.07,
        duration: 1.1,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.contact__mail', start: 'top 85%' }
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section ref={root} className="contact" id="contact" aria-labelledby="contact-title">
      <div className="contact__panel">
        <div className="container contact__inner">
          <span className="eyebrow contact__eyebrow">Contact</span>
          <h2 id="contact-title" className="contact__title display">
            <SplitText text="Let’s design" tag="span" splitType="words, chars" effect="rise" mask delay={24} textAlign="left" />
            <span className="contact__title-row">
              <SplitText text="what’s next" tag="span" splitType="words, chars" effect="rise" mask delay={24} textAlign="left" />
              <span className="script contact__script">together.</span>
            </span>
          </h2>

          <div className="contact__mail">
            <Magnet padding={70} magnetStrength={6} maxOffset={14}>
              <a className="contact__mail-link" href={`mailto:${profile.email}`} data-cursor="Write">
                <span className="contact__mail-text">{profile.email}</span>
                <ArrowCircle variant="solid" size={64} direction="up-right" />
              </a>
            </Magnet>
            <button type="button" className={`contact__copy ${copied ? 'is-copied' : ''}`} onClick={copy} aria-live="polite">
              {copied ? <Check width={16} height={16} /> : <Copy width={16} height={16} />}
              {copied ? 'Copied to clipboard' : 'Copy email'}
            </button>
          </div>

          <div className="contact__row">
            <a href={profile.behance} target="_blank" rel="noreferrer" className="contact__social">
              <Behance width={18} height={18} /> Behance <ArrowUpRight width={14} height={14} />
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="contact__social">
              <Github width={18} height={18} /> GitHub <ArrowUpRight width={14} height={14} />
            </a>
            <a href={profile.resume} target="_blank" rel="noreferrer" className="contact__social">
              <Download width={18} height={18} /> Résumé (PDF)
            </a>
            <span className="contact__loc">{profile.location}</span>
          </div>
        </div>

        <div className="contact__pressure" aria-hidden="true">
          {fine ? (
            <TextPressure
              text="NAFIZ IMTIAZ"
              fontFamily="Archivo Variable"
              fontUrl=""
              width
              weight
              italic={false}
              flex
              radius={0.42}
              smoothing={0.55}
              idle="wave"
              idleSpeed={0.6}
              textColor={theme === 'dark' ? '#0a111c' : '#f6f1ea'}
              minFontSize={48}
            />
          ) : (
            <p className="contact__name-static">NAFIZ IMTIAZ</p>
          )}
        </div>

        <footer className="container contact__foot">
          <span className="contact__brand">
            <LogoMark /> © 2026 Nafiz Imtiaz
          </span>
          <span>Designed in Figma · Built with React, Three.js & GSAP</span>
          <button
            type="button"
            className="contact__top"
            onClick={() => scrollToTarget(0)}
            aria-label="Back to top"
            data-cursor="Top"
          >
            Back to top ↑
          </button>
        </footer>
      </div>
    </section>
  );
}
