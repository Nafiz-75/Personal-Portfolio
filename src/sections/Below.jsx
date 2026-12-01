import Marquee from './marquee/Marquee';
import Professional from './professional/Professional';
import Works from './works/Works';
import CaseStudies from './cases/CaseStudies';
import About from './about/About';
import Experience from './experience/Experience';
import Contact from './contact/Contact';
import { useEffect } from 'react';

/* Everything below the fold ships as its own chunk so the hero paints fast. */
export default function Below() {
  useEffect(() => {
    window.__sectionsReady = true;
    window.dispatchEvent(new Event('sections-ready'));
  }, []);
  return (
    <>
      <Marquee />
      <div id="works">
        <Professional />
        <Works />
      </div>
      <CaseStudies />
      <About />
      <Experience />
      <Contact />
    </>
  );
}
