// Styles
import styles from './PriceChange.module.scss';

/** Signed percentage: green when it grew, red when it fell. */
export function PriceChange({ percent }: { percent: number }) {
  return (
    <span className={percent >= 0 ? styles.up : styles.down}>
      {percent >= 0 ? '+' : ''}
      {percent.toFixed(2)}%
    </span>
  );
}
