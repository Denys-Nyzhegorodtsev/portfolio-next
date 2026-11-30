'use client';

// Libraries
import { useEffect, useRef } from 'react';
import { motionOk } from '@/lib/motion';

// Styles
import styles from './CursorGlow.module.scss';

/** A soft light that follows the pointer. Only on devices with a mouse. */
export function CursorGlow() {
  const el = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!motionOk()) return;
    const move = (e: PointerEvent) => {
      if (!el.current) return;
      el.current.style.opacity = '1';
      el.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    };
    addEventListener('pointermove', move, { passive: true });
    return () => removeEventListener('pointermove', move);
  }, []);

  return <div ref={el} className={styles.glow} aria-hidden="true" />;
}
