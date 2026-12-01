import { useEffect, useRef, useState } from 'react';

/**
 * React Bits <DecryptedText/> — characters scramble then resolve one by one,
 * left to right. Lightweight port (no motion/react); renders the final string
 * for screen readers and only animates the visual copy.
 */
const CHARSET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ/\\|<>_-+*#';

export default function DecryptedText({
  text,
  speed = 38,
  revealDelay = 0,
  play = true,
  className = '',
  encryptedClassName = 'is-encrypted',
  characters = CHARSET,
  onDone
}) {
  const [display, setDisplay] = useState(() => text.replace(/\S/g, ' '));
  const [revealed, setRevealed] = useState(0);
  const doneRef = useRef(onDone);
  doneRef.current = onDone;

  useEffect(() => {
    if (!play) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(text);
      setRevealed(text.length);
      return undefined;
    }
    let i = 0;
    let frame = 0;
    let timer;
    const start = setTimeout(function step() {
      frame++;
      if (frame % 2 === 0) i++;
      const out = text
        .split('')
        .map((ch, idx) => {
          if (ch === ' ' || idx < i) return ch;
          return characters[(Math.random() * characters.length) | 0];
        })
        .join('');
      setDisplay(out);
      setRevealed(i);
      if (i < text.length) timer = setTimeout(step, speed);
      else {
        setDisplay(text);
        doneRef.current?.();
      }
    }, revealDelay);
    return () => {
      clearTimeout(start);
      clearTimeout(timer);
    };
  }, [text, speed, revealDelay, play, characters]);

  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {display.split('').map((ch, idx) => (
          <span key={idx} className={idx >= revealed && ch !== ' ' ? encryptedClassName : undefined}>
            {ch}
          </span>
        ))}
      </span>
    </span>
  );
}
