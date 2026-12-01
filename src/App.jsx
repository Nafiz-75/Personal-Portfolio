import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ClickSpark from './components/reactbits/ClickSpark';
import Cursor from './components/ui/Cursor';
import Preloader from './sections/preloader/Preloader';
import Nav from './sections/nav/Nav';
import Hero from './sections/hero/Hero';
import { initSmoothScroll } from './lib/scroll';
import { useTheme } from './lib/hooks';

const Below = lazy(() => import('./sections/Below'));

export default function App() {
  const [intro, setIntro] = useState(false);
  const theme = useTheme();

  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    initSmoothScroll();
  }, []);

  const handleDone = useCallback(() => {
    setIntro(true);
    requestAnimationFrame(() => ScrollTrigger.refresh());
  }, []);

  return (
    <ClickSpark
      sparkColor={theme === 'dark' ? '#f3b04f' : '#17508f'}
      sparkSize={9}
      sparkRadius={22}
      sparkCount={9}
      duration={520}
      layer="front"
      style={{ minHeight: '100vh' }}
    >
      <Preloader onDone={handleDone} />
      <Cursor />
      <Nav show={intro} />
      <main id="main">
        <Hero play={intro} />
        <Suspense fallback={<div style={{ height: '100vh' }} />}>
          <Below />
        </Suspense>
      </main>
      <div className="grain" aria-hidden="true" />
    </ClickSpark>
  );
}
