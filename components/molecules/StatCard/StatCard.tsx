import { StatValue } from '@/components/atoms/StatValue/StatValue';
import s from './StatCard.module.scss';

export function StatCard({ value, suffix, label }: { value: number; suffix?: string; label: string }) {
  return (
    <div className={s.stat}>
      <StatValue value={value} suffix={suffix} />
      <span className={s.lbl}>{label}</span>
    </div>
  );
}
