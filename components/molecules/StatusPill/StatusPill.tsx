// Components
import { ColorDot } from '@/components/atoms/ColorDot/ColorDot';

// Types
import type { StatusPillProps } from './StatusPill.types';

// Styles
import styles from './StatusPill.module.scss';

export function StatusPill({ color = 'var(--up)', children }: StatusPillProps) {
  return (
    <div className={styles.status}>
      <ColorDot color={color} pulse={color} />
      {children}
    </div>
  );
}
