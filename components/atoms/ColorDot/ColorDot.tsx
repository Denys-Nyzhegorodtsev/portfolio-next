// Libraries
import { cx } from '@/lib/cx';

// Types
import type { CSSProperties } from 'react';

// Styles
import styles from './ColorDot.module.scss';

interface Props {
  /** Any CSS colour: '#00dc82', 'var(--up)' */
  color: string;
  /** Diameter in px */
  size?: number;
  /** Colour of the pulsing ring; no ring without it */
  pulse?: string;
}

export function ColorDot({ color, size = 8, pulse }: Props) {
  const style = { '--dot-color': color, '--dot-size': `${size}px`, '--dot-pulse': pulse } as CSSProperties;

  return <span className={cx(styles.dot, pulse && styles.pulse)} style={style} aria-hidden="true" />;
}
