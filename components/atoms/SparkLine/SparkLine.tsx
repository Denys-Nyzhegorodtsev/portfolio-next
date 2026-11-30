// Types
import type { SparkLineProps } from './SparkLine.types';

// Styles
import styles from './SparkLine.module.scss';

export function SparkLine({ values }: SparkLineProps) {
  const up = values.at(-1)! >= values[0];

  // scale the series into a 70 × 22 box with 1px padding
  const min = Math.min(...values);
  const range = Math.max(...values) - min || 1;
  const points = values
    .map((n, i) => `${((i / (values.length - 1)) * 68 + 1).toFixed(1)},${(21 - ((n - min) / range) * 20).toFixed(1)}`)
    .join(' ');

  return (
    <svg className={styles.spark} viewBox="0 0 70 22" aria-hidden="true">
      <polyline
        points={points}
        fill="none"
        stroke={up ? 'var(--up)' : 'var(--down)'}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}
