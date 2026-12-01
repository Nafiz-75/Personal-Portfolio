import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ScrollFloat from '../../components/reactbits/ScrollFloat';
import TiltedCard from '../../components/reactbits/TiltedCard';
import { PillLink } from '../../components/ui/Buttons';
import { professional } from '../../data/content';
import { BookingMock, SuperAdminMock, HotelierMock, MobileMock } from './Mocks';
import './professional.css';

gsap.registerPlugin(ScrollTrigger);

function Visual({ item }) {
  switch (item.visual) {
    case 'booking':
      return <BookingMock />;
    case 'super':
      return <SuperAdminMock />;
    case 'hotelier':
      return <HotelierMock />;
    default:
      return <MobileMock images={item.images} />;
  }
}

/**
 * Obaknil OTA — four products as a stack of sticky cards. Each arriving
 * card pushes the previous one back in depth (scale + dim), so the whole
 * ecosystem reads as one layered system.
 */
export default function Professional() {
  const root = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.pro-card');
      const mm = gsap.matchMedia();
      mm.add('(min-width: 960px) and (min-height: 640px)', () => cards.forEach((card, i) => {
        if (i === cards.length - 1) return;
        const next = cards[i + 1];
        gsap.fromTo(card.querySelector('.pro-card__inner'), { scale: 1, yPercent: 0, filter: 'brightness(1)' }, {
          scale: 0.9,
          yPercent: -4,
          filter: 'brightness(0.88)',
          ease: 'none',
          scrollTrigger: { trigger: next, start: 'top bottom', end: 'top 14%', scrub: true }
        });
      }));
      gsap.utils.toArray('.pro-card__inner').forEach(inner => {
        gsap.from(inner.querySelectorAll('[data-reveal]'), {
          y: 40,
          autoAlpha: 0,
          duration: 1,
          ease: 'expo.out',
          stagger: 0.07,
          scrollTrigger: { trigger: inner, start: 'top 75%' }
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="pro section" id="professional" aria-label="Professional work — Obaknil OTA">
      <div className="container pro__intro">
        <div className="pro__intro-left">
          <span className="eyebrow">Professional work · 2026 — now</span>
          <ScrollFloat
            containerClassName="pro__title display"
            textClassName="pro__title-text"
            animationDuration={1}
            ease="back.inOut(2)"
            scrollStart="center bottom+=40%"
            scrollEnd="bottom bottom-=30%"
            stagger={0.025}
          >
            Obaknil OTA
          </ScrollFloat>
        </div>
        <div className="pro__intro-right">
          <p className="pro__lede">
            A complete hotel-booking ecosystem, designed end to end — the guest booking engine, two operator dashboards and the companion
            mobile app — from research and flows to developer-ready Figma.
          </p>
          <div className="pro__tilt">
            <TiltedCard
              imageSrc={import.meta.env.BASE_URL + 'images/obaknil-splash.webp'}
              altText="Obaknil mobile app splash screen"
              captionText="Obaknil · Live on Google Play"
              containerHeight="220px"
              containerWidth="160px"
              imageHeight="220px"
              imageWidth="160px"
              rotateAmplitude={14}
              scaleOnHover={1.06}
              showTooltip
              flipOnClick={false}
              radius={22}
              glare={0.35}
              floating
            />
          </div>
        </div>
      </div>

      <div className="pro__stack container">
        {professional.map((item, i) => (
          <article key={item.id} className="pro-card" style={{ '--i': i }} aria-labelledby={`pro-${item.id}`}>
            <div className="pro-card__inner">
              <div className="pro-card__text">
                <div className="pro-card__top" data-reveal>
                  <span className="pro-card__num">0{i + 1}</span>
                  {item.status && <span className="works__live">{item.status}</span>}
                  <span className="pro-card__tools">{item.tools.join(' · ')}</span>
                </div>
                <h3 id={`pro-${item.id}`} className="pro-card__title display" data-reveal>
                  {item.title}
                </h3>
                <p className="pro-card__summary" data-reveal>
                  {item.summary}
                </p>
                <p className="pro-card__point" data-reveal>
                  {item.point}
                </p>
                <div className="pro-card__links" data-reveal>
                  {item.links.map(l => (
                    <PillLink key={l.href} href={l.href} variant="solid">
                      {l.label}
                    </PillLink>
                  ))}
                </div>
              </div>
              <div className="pro-card__visual" data-reveal>
                <Visual item={item} />
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
