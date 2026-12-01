import Magnet from '../reactbits/Magnet';
import { ArrowRight, ArrowUpRight } from './Icons';
import './ui.css';

/** Circular arrow button (hero "Explore My Work", featured project, etc.). */
export function ArrowCircle({ as: Tag = 'span', variant = 'outline', size = 44, direction = 'right', className = '', ...rest }) {
  const Icon = direction === 'up-right' ? ArrowUpRight : ArrowRight;
  return (
    <Tag className={`arrow-circle arrow-circle--${variant} ${className}`} style={{ '--size': `${size}px` }} {...rest}>
      <Icon className="arrow-circle__icon arrow-circle__icon--a" />
      <Icon className="arrow-circle__icon arrow-circle__icon--b" />
    </Tag>
  );
}

/**
 * Pill link with a magnetic pull (React Bits Magnet) and a fill that sweeps
 * in from the cursor side on hover.
 */
export function PillLink({ href, children, variant = 'solid', icon = 'up-right', magnetic = true, external = true, ...rest }) {
  const Icon = icon === 'right' ? ArrowRight : ArrowUpRight;
  const link = (
    <a
      href={href}
      className={`pill-link pill-link--${variant}`}
      data-cursor="Open"
      {...(external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
      {...rest}
    >
      <span className="pill-link__fill" aria-hidden="true" />
      <span className="pill-link__label">{children}</span>
      <span className="pill-link__icon">
        <Icon width={16} height={16} />
      </span>
    </a>
  );
  if (!magnetic) return link;
  return (
    <Magnet padding={40} magnetStrength={5} maxOffset={10} exclusive={false}>
      {link}
    </Magnet>
  );
}
