// Libraries
import { motionOk } from '@/lib/motion';

// Types
import type { PointerEvent } from 'react';

/**
 * 3D tilt toward the pointer, plus --mx / --my CSS variables so the card can
 * draw a spotlight where the pointer is.
 */
export function useTilt<T extends HTMLElement>({ max = 6, perspective = 900 } = {}) {
  return {
    onPointerMove(e: PointerEvent<T>) {
      if (!motionOk()) return;
      const el = e.currentTarget;
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      el.style.transform = `perspective(${perspective}px) rotateX(${(0.5 - py) * max}deg) rotateY(${(px - 0.5) * max}deg)`;
      el.style.setProperty('--mx', `${px * 100}%`);
      el.style.setProperty('--my', `${py * 100}%`);
    },
    onPointerLeave(e: PointerEvent<T>) {
      e.currentTarget.style.transform = '';
    },
  };
}
