// Libraries
import { useId } from 'react';

// Styles
import styles from './LogoMark.module.scss';

/**
 * D and N drawn as one stroke: the right side of D is the first stem of N.
 * The stroke uses the hero name's gradient; the node at the end pops in
 * after the line is drawn, like an active point in a vector editor.
 */
export function LogoMark() {
  const gradId = `logo-grad-${useId()}`;

  return (
    <svg className={styles.mark} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="0.35">
          <stop offset="0" className={styles.stop1} />
          <stop offset="0.5" className={styles.stop2} />
          <stop offset="1" className={styles.stop3} />
        </linearGradient>
      </defs>
      <path
        className={styles.stroke}
        stroke={`url(#${gradId})`}
        pathLength="1"
        d="M17 6H5v20h4a8 8 0 0 0 8-8V6l9 20V9.5"
      />
      <circle className={styles.node} cx="26" cy="6" r="2.4" />
    </svg>
  );
}
