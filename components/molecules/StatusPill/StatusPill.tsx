import type { ReactNode } from 'react';
import { ColorDot } from '@/components/atoms/ColorDot/ColorDot';
import s from './StatusPill.module.scss';

export function StatusPill({ color = 'var(--up)', children }: { color?: string; children: ReactNode }) {
  return (
    <div className={s.status}>
      <ColorDot color={color} pulse={color} />
      {children}
    </div>
  );
}
