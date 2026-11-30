// Libraries
import { cx } from '@/lib/cx';

// Types
import type { CSSProperties } from 'react';
import type { ColorDotProps } from './ColorDot.types';

// Styles
import styles from './ColorDot.module.scss';

export function ColorDot({ color, size = 8, pulse }: ColorDotProps) {
  const style = { '--dot-color': color, '--dot-size': `${size}px`, '--dot-pulse': pulse } as CSSProperties;

  return <span className={cx(styles.dot, pulse && styles.pulse)} style={style} aria-hidden="true" />;
}
