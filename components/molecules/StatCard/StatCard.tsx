// Components
import { StatValue } from '@/components/atoms/StatValue/StatValue';

// Styles
import styles from './StatCard.module.scss';

export function StatCard({ value, suffix, label }: { value: number; suffix?: string; label: string }) {
  return (
    <div className={styles.stat}>
      <StatValue value={value} suffix={suffix} />
      <span className={styles.lbl}>{label}</span>
    </div>
  );
}
