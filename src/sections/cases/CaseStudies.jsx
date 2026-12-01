import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import FlowingMenu from '../../components/reactbits/FlowingMenu';
import ScrollFloat from '../../components/reactbits/ScrollFloat';
import CountUp from '../../components/reactbits/CountUp';
import ShinyText from '../../components/reactbits/ShinyText';
import { PillLink } from '../../components/ui/Buttons';
import { caseStudies } from '../../data/content';
import { useTheme, useIsDesktop } from '../../lib/hooks';
import './cases.css';

gsap.registerPlugin(ScrollTrigger);

function Metric({ m }) {
  return (
    <div className="metric">
      <strong className="metric__value">
        {m.text ? (
          m.text
        ) : m.from !== undefined ? (
          <>
            <span className="metric__from">{m.from}</span>
            <span className="metric__arrow" aria-hidden="true">
              →
            </span>
            <CountUp from={m.from} to={m.value} decimals={m.decimals} suffix={m.suffix} direction="up" duration={2.2} />
          </>
        ) : (
          <CountUp to={m.value} suffix={m.suffix} duration={2} />
        )}
      </strong>
      <span className="metric__label">{m.label}</span>
    </div>
  );
}

export default function CaseStudies() {
  const root = useRef(null);
  const theme = useTheme();
  const desktop = useIsDesktop();
  const [lead, ...rest] = caseStudies;

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.case-lead__media', {
        clipPath: 'inset(18% 12% 18% 12% round 28px)',
        scale: 1.08,
        duration: 1.6,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.case-lead', start: 'top 70%' }
      });
      gsap.to('.case-lead__media img', {
        yPercent: -8,
        ease: 'none',
        scrollTrigger: { trigger: '.case-lead', start: 'top bottom', end: 'bottom top', scrub: true }
      });
      gsap.from('.case-lead__body > *', {
        y: 36,
        autoAlpha: 0,
        stagger: 0.07,
        duration: 1,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.case-lead', start: 'top 65%' }
      });
      gsap.from('.case-card', {
        y: 60,
        autoAlpha: 0,
        stagger: 0.1,
        duration: 1.1,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.case-cards', start: 'top 80%' }
      });
      gsap.from('.cases__menu-wrap', {
        y: 50,
        autoAlpha: 0,
        duration: 1.1,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.cases__menu-wrap', start: 'top 85%' }
      });
    }, root);
    return () => ctx.revert();
  }, [desktop]);

  const dark = theme === 'dark';
  const menuItems = rest.map(c => ({
    text: c.title,
    meta: c.subtitle,
    link: c.links[0].href,
    image: c.imageSm,
    marquee: `${c.title} — ${c.subtitle}`
  }));

  return (
    <section ref={root} className="cases section" id="case-studies" aria-label="UX case studies">
      <div className="container cases__head">
        <span className="eyebrow">UX case studies · Behance</span>
        <ScrollFloat
          containerClassName="cases__title"
          textClassName="cases__title-text"
          scrollStart="center bottom+=40%"
          scrollEnd="bottom bottom-=30%"
          stagger={0.025}
        >
          Research, made visible
        </ScrollFloat>
        <p className="cases__lede">
          Four published investigations — from auditing a national passport portal to cutting a pizza prototype’s first visit from 85
          requests to 19.
        </p>
      </div>

      {/* Lead case study */}
      <article className="container case-lead" aria-labelledby="case-lead-title">
        <a className="case-lead__media" href={lead.links[0].href} target="_blank" rel="noreferrer" data-cursor="Read">
          <img src={lead.image} alt={`${lead.title} — ${lead.subtitle} case study cover`} loading="lazy" width="1600" height="900" />
          <span className="case-lead__badge">
            <ShinyText text={`New · ${lead.date}`} color={dark ? '#c9c2b8' : '#5b6474'} shineColor={dark ? '#ffffff' : '#0b1b33'} speed={3} />
          </span>
        </a>
        <div className="case-lead__body">
          <p className="case-lead__kicker">
            <span className="works__live">{lead.status}</span> UX Case Study
          </p>
          <h3 id="case-lead-title" className="case-lead__title display">
            {lead.title}
            <span>{lead.subtitle}</span>
          </h3>
          <p className="case-lead__summary">{lead.summary}</p>
          <p className="case-lead__role">{lead.role}</p>
          <div className="case-lead__metrics">
            {lead.metrics.map(m => (
              <Metric key={m.label} m={m} />
            ))}
          </div>
          <ul className="case-lead__methods">
            {lead.methods.map(m => (
              <li key={m}>{m}</li>
            ))}
          </ul>
          <div className="case-lead__links">
            {lead.links.map((l, i) => (
              <PillLink key={l.href} href={l.href} variant={i === 0 ? 'solid' : 'ghost'}>
                {l.label === 'Behance' ? 'Read the case study' : l.label === 'Live' ? 'Live prototype' : 'Figma file'}
              </PillLink>
            ))}
          </div>
        </div>
      </article>

      {/* Index of all case studies — React Bits FlowingMenu on desktop */}
      {desktop ? (
        <div className="container cases__menu-wrap">
          <p className="cases__menu-label">More case studies</p>
          <div className="cases__menu" style={{ height: `${rest.length * 124}px` }}>
            <FlowingMenu
              items={menuItems}
              textColor={dark ? '#efe8de' : '#0b1b33'}
              bgColor="transparent"
              marqueeBgColor={dark ? '#efe8de' : '#0c2647'}
              marqueeTextColor={dark ? '#0b1b33' : '#f6f1ea'}
              borderColor={dark ? 'rgba(239,232,222,0.14)' : 'rgba(11,27,51,0.14)'}
              showIndex
              showArrow
              align="left"
              imageShape="pill"
              speed={70}
              ariaLabel="All case studies"
            />
          </div>
        </div>
      ) : (
      <div className="container case-cards">
        {rest.map(c => (
          <a key={c.id} className="case-card" href={c.links[0].href} target="_blank" rel="noreferrer" data-cursor="Read">
            <span className="case-card__media">
              <img src={c.imageSm} alt={`${c.title} — ${c.subtitle}`} loading="lazy" width="800" height="500" />
            </span>
            <span className="case-card__body">
              <span className="case-card__sub">{c.subtitle}</span>
              <span className="case-card__title">{c.title}</span>
              <span className="case-card__summary">{c.point}</span>
              <span className="case-card__metrics">
                {c.metrics.map(m => (
                  <Metric key={m.label} m={m} />
                ))}
              </span>
            </span>
          </a>
        ))}
      </div>
      )}
    </section>
  );
}
