import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitText from '../../components/reactbits/SplitText';
import BlurText from '../../components/reactbits/BlurText';
import { experience, toolkit } from '../../data/content';
import './experience.css';

gsap.registerPlugin(ScrollTrigger);

export default function Experience() {
  const root = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.xp__line-fill',
        { scaleY: 0 },
        { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.xp__list', start: 'top 70%', end: 'bottom 60%', scrub: true } }
      );
      gsap.utils.toArray('.xp__item').forEach(item => {
        ScrollTrigger.create({
          trigger: item,
          start: 'top 66%',
          end: 'bottom 40%',
          toggleClass: { targets: item, className: 'is-on' }
        });
        gsap.from(item.querySelectorAll('.xp__when, .xp__org, .xp__points li'), {
          y: 24,
          autoAlpha: 0,
          stagger: 0.06,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: item, start: 'top 80%' }
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="xp section" id="experience" aria-labelledby="xp-title">
      <div className="container xp__grid">
        <header className="xp__head">
          <span className="eyebrow">Experience</span>
          <h2 id="xp-title" className="xp__title display">
            <SplitText text="The path" tag="span" splitType="chars" effect="skew" delay={30} textAlign="left" />
            <span className="script xp__script">so far</span>
          </h2>
          <p className="xp__lede">Two years of shipping interfaces — from local client work to designing a full OTA platform.</p>
          <div className="xp__toolkit">
            <p>Toolkit</p>
            <ul>
              {toolkit.map(t => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </header>

        <ol className="xp__list">
          <span className="xp__line" aria-hidden="true">
            <span className="xp__line-fill" />
          </span>
          {experience.map(x => (
            <li key={x.role + x.when} className="xp__item">
              <span className="xp__node" aria-hidden="true" />
              <p className="xp__when">{x.when}</p>
              <BlurText as="h3" text={x.role} className="xp__role" delay={40} />
              <p className="xp__org">{x.org}</p>
              <ul className="xp__points">
                {x.points.map(p => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
