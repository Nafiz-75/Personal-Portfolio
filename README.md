# Nafiz Imtiaz — Portfolio

React 19 + Vite site. GSAP ScrollTrigger and Lenis handle motion and scrolling, Three.js draws the Works gallery, Anime.js drives the preloader counter, and React Bits provides interactive components.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run preview
```

## Structure

```
src/
  data/content.js          all copy + links (from Nafiz_Imtiaz_Projects.md and the résumé)
  styles/tokens.css        light + dark design tokens, type scale, the hero unit --u
  lib/scroll.js            single Lenis instance on GSAP's ticker; velocity bus for marquees
  lib/hooks.js             theme (View Transitions circular reveal), media queries
  components/reactbits/    React Bits components (see below)
  components/ui/           Logo, buttons, icons, custom cursor
  sections/                preloader, nav, hero, marquee, professional, works, cases, about, experience, contact
  three/WorksScene.js      the curved WebGL gallery (lazy-loaded chunk)
scripts/prepare-assets.py  regenerates public/images (portrait matte + WebP)
```

## Hero

On desktop (≥1024px wide and landscape) the hero is laid out on the reference's 1672×941 grid. `--u` is one reference pixel at the current width, so every position in `sections/hero/hero.css` is the pixel value measured from the reference. Narrower screens use a stacked layout with the same layers. The "Tomorrow" perspective is controlled by the `--tm-*` custom properties.

## React Bits usage

| Component | Where |
|---|---|
| SplitText | Hero "Better" / "Tomorrow", preloader words, Works titles, Experience, Contact |
| BlurText | Hero "Designing" and intro, Experience roles |
| DecryptedText | Hero "UI/UX DESIGNER" |
| ScrollVelocity | Crossing marquee bands |
| ScrollFloat | "Obaknil OTA" and "Research, made visible" headings |
| ScrollReveal | About paragraph |
| CountUp | Stats and case-study metrics |
| TiltedCard | Obaknil app card |
| FlowingMenu | Case-study index (desktop) |
| ShinyText | Availability badge, "New" badge |
| Magnet | CTAs, Explore, email |
| ClickSpark | Whole site |
| TextPressure | Giant name in the footer |

SplitText, ScrollReveal, ScrollFloat, Magnet, ClickSpark, TextPressure, ShinyText, TiltedCard and FlowingMenu are the registry sources. The only changes are that FlowingMenu uses an inline SVG icon instead of `@hugeicons` and TextPressure can skip the Google Fonts import. BlurText, CountUp, DecryptedText and ScrollVelocity are GSAP ports of the `motion/react` originals, so the site runs on one animation engine.
