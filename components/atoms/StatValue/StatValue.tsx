'use client';

// Hooks
import { useCountUp } from '@/hooks/useCountUp';

// Types
import type { StatValueProps } from './StatValue.types';

// Styles
import styles from './StatValue.module.scss';

/** A big number that counts up from 0 when the page opens. */
export function StatValue({ value, suffix }: StatValueProps) {
  const count = useCountUp(value);

  return (
    <b className={styles.value}>
      {count}
      {suffix && <em className={styles.suffix}>{suffix}</em>}
    </b>
  );
}
