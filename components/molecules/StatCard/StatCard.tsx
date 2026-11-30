// Components
import { StatValue } from '@/components/atoms/StatValue/StatValue';

// Types
import type { StatCardProps } from './StatCard.types';

// Styles
import styles from './StatCard.module.scss';

export function StatCard({ value, suffix, label }: StatCardProps) {
  return (
    <div className={styles.stat}>
      <StatValue value={value} suffix={suffix} />
      <span className={styles.lbl}>{label}</span>
    </div>
  );
}
