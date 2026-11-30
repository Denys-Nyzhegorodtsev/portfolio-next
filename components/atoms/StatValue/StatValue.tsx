'use client';

// Hooks
import { useCountUp } from '@/hooks/useCountUp';

// Styles
import styles from './StatValue.module.scss';

/** A big number that counts up from 0 when the page opens. */
export function StatValue({ value, suffix }: { value: number; suffix?: string }) {
  const count = useCountUp(value);

  return (
    <b className={styles.value}>
      {count}
      {suffix && <em className={styles.suffix}>{suffix}</em>}
    </b>
  );
}
