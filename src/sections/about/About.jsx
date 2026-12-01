import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ScrollReveal from '../../components/reactbits/ScrollReveal';
import CountUp from '../../components/reactbits/CountUp';
import ShinyText from '../../components/reactbits/ShinyText';
import Magnet from '../../components/reactbits/Magnet';
import { PillLink } from '../../components/ui/Buttons';
import { profile, stats, competencies } from '../../data/content';
import { useTheme } from '../../lib/hooks';
import './about.css';

gsap.registerPlugin(ScrollTrigger);

/** Rotating circular label around the portrait (SVG textPath, scroll-driven spin). */
function Ring() {
  const text = 'UI/UX DESIGNER • RESEARCH-DRIVEN • DHAKA, BANGLADESH • ';
  return (
    <svg className="about__ring" viewBox="0 0 200 200" aria-hidden="true">
      <defs>
        <path id="about-ring-path" d="M100 100 m-82 0 a82 82 0 1 1 164 0 a82 82 0 1 1 -164 0" />
      </defs>
      <text>
        <textPath href="#about-ring-path" startOffset="0">
          {text}
        </textPath>
      </text>
    </svg>
  );
}

export default function About() {
  const root = useRef(null);
  const theme = useTheme();

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to('.about__ring', {
        rotate: 300,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: 0.8 }
      });
      gsap.fromTo(
        '.about__portrait img',
        { yPercent: 12, scale: 1.08 },
        { yPercent: -4, scale: 1, ease: 'none', scrollTrigger: { trigger: '.about__portrait', start: 'top bottom', end: 'bottom top', scrub: true } }
      );
      gsap.from('.about__stat', {
        y: 50,
        autoAlpha: 0,
        stagger: 0.08,
        duration: 1.1,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.about__stats', start: 'top 85%' }
      });
      gsap.from('.about__chips li', {
        y: 20,
        autoAlpha: 0,
        stagger: 0.03,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.about__chips', start: 'top 90%' }
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="about section" id="about" aria-labelledby="about-title">
      <div className="container about__grid">
        <aside className="about__side">
          <div className="about__portrait">
            <div className="about__portrait-bg" />
            <div className="about__portrait-clip">
              <img src={import.meta.env.BASE_URL + 'images/portrait-sm.webp'} alt="Portrait of Nafiz Imtiaz" loading="lazy" width="431" height="512" />
            </div>
            <Ring />
          </div>
          <div className="about__status">
            <span className="about__dot" aria-hidden="true" />
            <ShinyText
              text="Open to full-time & freelance roles"
              color={theme === 'dark' ? '#a9b2c1' : '#5b6474'}
              shineColor={theme === 'dark' ? '#ffffff' : '#0b1b33'}
              speed={2.6}
            />
          </div>
        </aside>

        <div className="about__main">
          <span className="eyebrow" id="about-title">
            About me
          </span>
          <ScrollReveal
            baseOpacity={0.12}
            enableBlur
            blurStrength={6}
            baseRotation={2}
            containerClassName="about__reveal"
            textClassName="about__reveal-text"
            wordAnimationEnd="center center"
            rotationEnd="center center"
          >
            {profile.summary}
          </ScrollReveal>

          <div className="about__stats">
            {stats.map(s => (
              <div key={s.label} className="about__stat">
                <strong>
                  <CountUp to={s.value} suffix={s.suffix} duration={2.2} />
                </strong>
                <span className="about__stat-label">{s.label}</span>
                <span className="about__stat-note">{s.note}</span>
              </div>
            ))}
          </div>

          <div className="about__skills">
            <p className="about__skills-title">Core competencies</p>
            <ul className="about__chips">
              {competencies.map(c => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>

          <div className="about__cta">
            <PillLink href={profile.resume} variant="solid" icon="up-right">
              Download résumé
            </PillLink>
            <Magnet padding={40} magnetStrength={5} maxOffset={8} exclusive={false}>
              <a className="about__text-link" href={profile.behance} target="_blank" rel="noreferrer">
                Behance profile ↗
              </a>
            </Magnet>
          </div>
        </div>
      </div>
    </section>
  );
}
