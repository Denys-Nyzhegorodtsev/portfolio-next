// Components
import { StatCard } from '@/components/molecules/StatCard/StatCard';

// Types
import type { HeroStatsProps } from './HeroStats.types';

// Styles
import styles from './HeroStats.module.scss';

export function HeroStats({ stats }: HeroStatsProps) {
  return (
    <div className={styles.stats} data-inspect="stats">
      {stats.map((stat) => (
        <StatCard key={stat.label} value={stat.value} suffix={stat.suffix} label={stat.label} />
      ))}
    </div>
  );
}
