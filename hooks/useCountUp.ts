// Libraries
import { useEffect, useState } from 'react';
import { prefersReducedMotion } from '@/lib/motion';

/** Counts from 0 to `to` with an ease-out curve. SSR renders the final value. */
export function useCountUp(to: number, { duration = 1400, delay = 400 } = {}) {
  const [value, setValue] = useState(to);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const t0 = performance.now() + delay;
    let raf = 0;
    const frame = (t: number) => {
      const p = Math.min(1, Math.max(0, (t - t0) / duration));
      setValue(Math.round(to * (1 - Math.pow(1 - p, 4))));
      if (p < 1) raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [to, duration, delay]);

  return value;
}
