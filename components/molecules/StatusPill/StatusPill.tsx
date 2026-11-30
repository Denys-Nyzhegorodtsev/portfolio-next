import type { ReactNode } from 'react';
import { ColorDot } from '@/components/atoms/ColorDot/ColorDot';
import styles from './StatusPill.module.scss';

export function StatusPill({ color = 'var(--up)', children }: { color?: string; children: ReactNode }) {
  return (
    <div className={styles.status}>
      <ColorDot color={color} pulse={color} />
      {children}
    </div>
  );
}
