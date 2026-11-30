// Types
import type { SoonBadgeProps } from './SoonBadge.types';

// Styles
import styles from './SoonBadge.module.scss';

export function SoonBadge({ label }: SoonBadgeProps) {
  return <sup className={styles.badge}>{label}</sup>;
}
