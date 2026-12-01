import ScrollVelocity from '../../components/reactbits/ScrollVelocity';
import { Sparkle } from '../hero/HeroArt';
import './marquee.css';

const A = ['UI/UX Design', 'Product Design', 'UX Research', 'Design Systems', 'Prototyping'];
const B = ['Booking Engines', 'Dashboards', 'E-commerce', 'Mobile Apps', 'Case Studies'];

const Row = ({ words }) => (
  <>
    {words.map(w => (
      <span key={w} className="marquee__word">
        {w}
        <Sparkle className="marquee__star" />
      </span>
    ))}
  </>
);

/**
 * Two crossing bands (React Bits ScrollVelocity). They speed up, reverse
 * and skew with the reader's scroll — the hand-off between hero and work.
 */
export default function Marquee() {
  return (
    <section className="marquee" id="marquee" aria-label="Disciplines">
      <div className="marquee__band marquee__band--back" aria-hidden="true">
        <ScrollVelocity texts={[<Row key="b" words={B} />]} velocity={-38} numCopies={4} />
      </div>
      <div className="marquee__band marquee__band--front">
        <ScrollVelocity texts={[<Row key="a" words={A} />]} velocity={46} numCopies={4} />
      </div>
    </section>
  );
}
