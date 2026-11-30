// Styles
import styles from './SoonBadge.module.scss';

export function SoonBadge({ label }: { label: string }) {
  return <sup className={styles.badge}>{label}</sup>;
}
