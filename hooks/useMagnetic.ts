import type { PointerEvent } from 'react';
import { motionOk } from '@/lib/motion';

/** The element follows the pointer a little while it is hovered. */
export function useMagnetic<T extends HTMLElement>({ x = 0.25, y = 0.35 } = {}) {
  return {
    onPointerMove(e: PointerEvent<T>) {
      if (!motionOk()) return;
      const el = e.currentTarget;
      const r = el.getBoundingClientRect();
      const dx = (e.clientX - r.left - r.width / 2) * x;
      const dy = (e.clientY - r.top - r.height / 2) * y;
      el.style.transform = `translate(${dx}px, ${dy}px)`;
    },
    onPointerLeave(e: PointerEvent<T>) {
      e.currentTarget.style.transform = '';
    },
  };
}
