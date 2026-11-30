'use client';

import { useCountUp } from '@/hooks/useCountUp';
import s from './StatValue.module.scss';

/** A big number that counts up from 0 when the page opens. */
export function StatValue({ value, suffix }: { value: number; suffix?: string }) {
  const count = useCountUp(value);

  return (
    <b className={s.value}>
      {count}
      {suffix && <em className={s.suffix}>{suffix}</em>}
    </b>
  );
}
